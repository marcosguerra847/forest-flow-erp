"""Integration tests: run after `lovable auth-session --json --self` against localhost."""
import math
import unittest
import uuid
from pathlib import Path
from playwright.async_api import async_playwright
from lovable_playwright_defaults import signed_in_context


class PedidoRomaneioTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.pw = await async_playwright().start()
        self.browser = await self.pw.chromium.launch(headless=True)
        self.context = await signed_in_context(self.browser)
        self.page = await self.context.new_page()
        await self.page.goto("http://localhost:8080/comercial", wait_until="networkidle")
        await self.page.get_by_role("heading", name="Clientes e pedidos", exact=True).wait_for()
        self.ids = await self.page.evaluate("""async (suffix) => {
          const {supabase:s} = await import('/src/integrations/supabase/client.ts');
          const {data,error} = await s.from('clientes').insert({nome:'TESTE ROMANEIO '+suffix}).select('id').single();
          if(error) throw Error(error.message);
          return {cliente:data.id};
        }""", uuid.uuid4().hex[:8])

    async def asyncTearDown(self):
        try:
            await self.page.evaluate("""async (ids) => {
              const {supabase:s} = await import('/src/integrations/supabase/client.ts');
              if(ids.pedido){
                const {error} = await s.from('pacotes_expedicao').delete().eq('pedido_id',ids.pedido);
                if(error) throw Error(error.message);
                const r = await s.from('pedidos').delete().eq('id',ids.pedido); if(r.error) throw Error(r.error.message);
              }
              const r = await s.from('clientes').delete().eq('id',ids.cliente); if(r.error) throw Error(r.error.message);
            }""", self.ids)
        finally:
            await self.browser.close()
            await self.pw.stop()

    async def pedido(self, **overrides):
        produto = dict(descricao="Ripa teste", comprimento_m="2", espessura_m="0.02", largura_m="0.10", qtd_blocos="2", pecas_por_pacote="50", valor_unitario="1000")
        payload = dict(codigo="PED-TESTE-"+uuid.uuid4().hex[:8], cliente_id=self.ids['cliente'], data="2026-12-03", data_entrega="2026-12-10", descricao="Ripa teste", tipo_carga="madeira", itens=[produto], qtd_itens=1, qtd_blocos=2, qtd_pecas=100, volume_m3=0.4, quantidade_venda=0.4, unidade_venda="m3", valor_unitario=0, valor_total=400, pagamento="Pix", situacao_pagamento="permuta", observacoes="Cortar conforme as medidas", status="em_producao")
        payload.update(overrides)
        pedido = await self.page.evaluate("""async (payload) => {
          const {supabase:s} = await import('/src/integrations/supabase/client.ts');
          const {data,error} = await s.from('pedidos').insert(payload).select('*').single();
          if(error) throw Error(error.message); return data;
        }""", payload)
        self.ids['pedido'] = pedido['id']
        return pedido

    async def gerar(self):
        return await self.page.evaluate("""async (id) => {
          const {supabase:s} = await import('/src/integrations/supabase/client.ts');
          const r = await s.rpc('gerar_romaneio_pedido',{_pedido_id:id});
          if(r.error) throw Error(r.error.message);
          const saved = await s.from('pacotes_expedicao').select('*').eq('id',r.data[0].id).single();
          const items = await s.from('itens_romaneio').select('*').eq('romaneio_id',r.data[0].id).order('criado_em');
          if(saved.error||items.error) throw Error('Falha ao reler romaneio');
          return {romaneio:saved.data,itens:items.data};
        }""", self.ids['pedido'])

    async def test_botao_copia_pedido_e_abre_romaneio_editavel(self):
        p = await self.pedido()
        await self.page.reload(wait_until="networkidle")
        await self.page.get_by_role('button', name=f"Gerar romaneio do pedido {p['codigo']}", exact=True).click()
        await self.page.get_by_role('button', name="Gerar romaneio", exact=True).click()
        await self.page.wait_for_url('**/expedicao*')
        await self.page.get_by_role('heading', name='Editar romaneio', exact=False).wait_for(timeout=30000)
        await self.page.wait_for_function("Array.from(document.querySelectorAll('[role=dialog] input')).some(i=>i.value==='Ripa teste')", timeout=30000)
        path = Path('/tmp/browser/pedido-romaneio'); path.mkdir(parents=True,exist_ok=True)
        await self.page.get_by_role('dialog').screenshot(path=str(path/'romaneio-preenchido.png'))
        result = await self.gerar()
        r, item = result['romaneio'], result['itens'][0]
        self.assertEqual(r['status'], 'pronto')
        self.assertIsNone(r['expedido_em'])
        self.assertIsNone(r['data_saida_carga'])
        self.assertEqual(r['situacao_pagamento'], 'permuta')
        self.assertEqual(r['forma_pagamento'], 'pix')
        self.assertEqual(r['valor_total'], 400)
        self.assertEqual(r['qtd_blocos'], 2)
        self.assertEqual(r['qtd_pecas'], 100)
        self.assertEqual(item['largura_m'], 0.10)
        self.assertAlmostEqual(item['volume_m3'], 0.4)
        self.assertIn('10/12/2026', r['observacoes'])

    async def test_cliques_repetidos_nao_duplicam_nem_alteram_pedido(self):
        p = await self.pedido()
        first, second = await self.gerar(), await self.gerar()
        self.assertEqual(first['romaneio']['id'], second['romaneio']['id'])
        data = await self.page.evaluate("""async(id)=>{const {supabase:s}=await import('/src/integrations/supabase/client.ts');return (await s.from('pedidos').select('*').eq('id',id).single()).data;}""",p['id'])
        self.assertEqual(data,p)

    async def test_cilindrica_preserva_diametro_e_volume_circular(self):
        item = dict(descricao='Escora teste', comprimento_m='2', espessura_m='0.10', largura_m='0.10', qtd_blocos='2', pecas_por_pacote='50', valor_unitario='1000')
        volume = math.pi * 0.05**2 * 2 * 100
        await self.pedido(tipo_carga='cilindrica',itens=[item],volume_m3=volume,quantidade_venda=volume,valor_total=round(volume*1000,2))
        result = await self.gerar()
        self.assertAlmostEqual(result['itens'][0]['volume_m3'],volume,places=6)
        self.assertEqual(result['romaneio']['espessura_cm'],10)
        self.assertEqual(result['itens'][0]['largura_m'],0.10)

    async def granel(self,tipo):
        await self.pedido(tipo_carga=tipo,itens=[],qtd_blocos=0,qtd_pecas=0,volume_m3=0,unidade_venda='ton',quantidade_venda=12,valor_unitario=100,valor_total=1200)
        result = await self.gerar()
        self.assertEqual(result['romaneio']['tipo_carga'],tipo)
        self.assertEqual(result['romaneio']['quantidade_venda'],12)
        self.assertEqual(result['romaneio']['volume_m3'],0)
        self.assertEqual(result['romaneio']['valor_total'],1200)
        self.assertEqual(result['itens'],[])

    async def test_cavaco_em_toneladas(self):
        await self.granel('cavaco')

    async def test_po_serra_em_toneladas(self):
        await self.granel('po_serra')

    async def test_legado_mantem_dados_disponiveis(self):
        await self.pedido(itens=[],valor_total=1234.56,volume_m3=8)
        result = await self.gerar()
        self.assertEqual(result['romaneio']['valor_total'],1234.56)
        self.assertEqual(result['romaneio']['volume_m3'],8)
        self.assertEqual(result['itens'],[])

    async def test_varios_produtos_preservam_medidas_e_ordem(self):
        itens = [dict(descricao=nome,comprimento_m='2',espessura_m='0.02',largura_m=largura,qtd_blocos='1',pecas_por_pacote='50',valor_unitario='1000') for nome,largura in [('Ripa 10','0.10'),('Ripa 5','0.05')]]
        await self.pedido(itens=itens,qtd_itens=2,volume_m3=0.3,quantidade_venda=0.3,valor_total=300)
        result = await self.gerar()
        self.assertEqual([i['descricao'] for i in result['itens']],['Ripa 10','Ripa 5'])
        self.assertEqual([i['largura_m'] for i in result['itens']],[0.10,0.05])
        self.assertEqual(result['romaneio']['valor_total'],300)


if __name__ == '__main__':
    unittest.main()