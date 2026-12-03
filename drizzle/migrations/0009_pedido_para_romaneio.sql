ALTER TABLE public.pacotes_expedicao ADD COLUMN pedido_id uuid REFERENCES public.pedidos(id) ON DELETE SET NULL;
CREATE UNIQUE INDEX pacotes_expedicao_pedido_unico ON public.pacotes_expedicao(pedido_id) WHERE pedido_id IS NOT NULL;
CREATE FUNCTION public.gerar_romaneio_pedido(_pedido_id uuid)
RETURNS TABLE(id uuid, codigo text)
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public
AS $$
DECLARE p public.pedidos%ROWTYPE; r public.pacotes_expedicao%ROWTYPE; nome text; item jsonb; primeiro jsonb; n integer; ord bigint; c numeric; e numeric; l numeric; blocos integer; por_pacote integer; pecas integer; volume numeric; preco numeric; pagamento text; granel boolean;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Entre no sistema para gerar o romaneio'; END IF;
 SELECT * INTO p FROM public.pedidos WHERE pedidos.id = _pedido_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Pedido não encontrado ou acesso não autorizado'; END IF;
 SELECT * INTO r FROM public.pacotes_expedicao WHERE pedido_id = p.id;
 IF FOUND THEN RETURN QUERY SELECT r.id, r.codigo; RETURN; END IF;
 SELECT clientes.nome INTO nome FROM public.clientes WHERE clientes.id = p.cliente_id;
 IF nome IS NULL THEN RAISE EXCEPTION 'Cliente do pedido não encontrado'; END IF;
 granel := p.tipo_carga IN ('cavaco','po_serra');
 n := CASE WHEN jsonb_typeof(p.itens) = 'array' THEN jsonb_array_length(p.itens) ELSE 0 END;
 primeiro := CASE WHEN n = 1 AND NOT granel THEN p.itens->0 ELSE NULL END;
 pagamento := lower(translate(trim(coalesce(p.pagamento,'')), 'ãáàâéêíóôõúç', 'aaaaeeiooouc'));
 pagamento := CASE pagamento WHEN 'pix' THEN 'pix' WHEN 'dinheiro' THEN 'dinheiro' WHEN 'transferencia' THEN 'transferencia' WHEN 'cartao' THEN 'cartao' WHEN 'boleto' THEN 'boleto' WHEN 'prazo' THEN 'prazo' WHEN 'a prazo' THEN 'prazo' ELSE 'outro' END;
 INSERT INTO public.pacotes_expedicao(pedido_id,codigo,cliente_nome,descricao,tipo_carga,qtd_blocos,qtd_pecas,volume_m3,quantidade_venda,unidade_venda,valor_unitario,valor_total,valor_previsto,forma_pagamento,situacao_pagamento,observacoes,status,espessura_cm,largura_cm,comprimento_m,pecas_por_pacote)
 VALUES(p.id,public.proximo_codigo('PX'),nome,coalesce(nullif(p.descricao,''),'Pedido '||p.codigo),p.tipo_carga,p.qtd_blocos,p.qtd_pecas,p.volume_m3,p.quantidade_venda,p.unidade_venda,CASE WHEN granel THEN p.valor_unitario WHEN p.volume_m3>0 THEN round(p.valor_total/p.volume_m3,2) ELSE p.valor_unitario END,p.valor_total,p.valor_total,pagamento,p.situacao_pagamento,
 concat_ws(E'\n','Pedido de origem: '||p.codigo,nullif(p.observacoes,''),CASE WHEN p.data_entrega IS NOT NULL THEN 'Previsão de entrega: '||to_char(p.data_entrega,'DD/MM/YYYY') END,CASE WHEN pagamento='outro' THEN 'Pagamento do pedido: '||nullif(p.pagamento,'') END),'pronto',
 nullif(replace(primeiro->>'espessura_m',',','.'),'')::numeric*100,
 nullif(replace(CASE WHEN p.tipo_carga='cilindrica' THEN primeiro->>'espessura_m' ELSE primeiro->>'largura_m' END,',','.'),'')::numeric*100,
 nullif(replace(primeiro->>'comprimento_m',',','.'),'')::numeric,
 nullif(primeiro->>'pecas_por_pacote','')::integer)
 RETURNING * INTO r;
 IF NOT granel AND n > 0 THEN
  FOR item,ord IN SELECT value,ordinality FROM jsonb_array_elements(p.itens) WITH ORDINALITY LOOP
   c := replace(item->>'comprimento_m',',','.')::numeric;
   e := replace(item->>'espessura_m',',','.')::numeric;
   l := CASE WHEN p.tipo_carga='cilindrica' THEN e ELSE replace(item->>'largura_m',',','.')::numeric END;
   blocos := (item->>'qtd_blocos')::integer; por_pacote := (item->>'pecas_por_pacote')::integer; pecas := blocos*por_pacote;
   preco := replace(item->>'valor_unitario',',','.')::numeric;
   volume := CASE WHEN p.tipo_carga='cilindrica' THEN pi()::numeric*power(e/2,2)*c*pecas ELSE c*e*l*pecas END;
   INSERT INTO public.itens_romaneio(romaneio_id,descricao,comprimento_m,espessura_m,largura_m,qtd_blocos,pecas_por_pacote,qtd_pecas,volume_m3,valor_unitario,valor_total,criado_em)
   VALUES(r.id,item->>'descricao',c,e,l,blocos,por_pacote,pecas,round(volume,6),preco,round(volume*preco,2),now()+ord*interval '1 microsecond');
  END LOOP;
 END IF;
 RETURN QUERY SELECT r.id,r.codigo;
END;
$$;
REVOKE ALL ON FUNCTION public.gerar_romaneio_pedido(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.gerar_romaneio_pedido(uuid) TO authenticated;
COMMENT ON COLUMN public.pacotes_expedicao.pedido_id IS 'Pedido de origem; uma conversão por pedido, sem modificar os dados originais.';