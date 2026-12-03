export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          acao: string
          criado_em: string
          id: number
          payload: Json | null
          registro_id: string
          tabela: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          criado_em?: string
          id?: number
          payload?: Json | null
          registro_id: string
          tabela: string
          usuario_id?: string | null
        }
        Update: {
          acao?: string
          criado_em?: string
          id?: number
          payload?: Json | null
          registro_id?: string
          tabela?: string
          usuario_id?: string | null
        }
        Relationships: []
      }
      cargas: {
        Row: {
          atualizado_em: string
          codigo: string
          criado_em: string
          criado_por: string | null
          data_recebimento: string | null
          data_saida: string
          entregue_em: string | null
          fotos: string[]
          gps_origem: string | null
          id: string
          motorista: string | null
          observacoes: string | null
          ordem_colheita_id: string
          placa_veiculo: string | null
          qtd_toras: number
          recebedor_nome: string | null
          status: Database["public"]["Enums"]["carga_status"]
          volume_carregado_m3: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          codigo: string
          criado_em?: string
          criado_por?: string | null
          data_recebimento?: string | null
          data_saida?: string
          entregue_em?: string | null
          fotos?: string[]
          gps_origem?: string | null
          id?: string
          motorista?: string | null
          observacoes?: string | null
          ordem_colheita_id: string
          placa_veiculo?: string | null
          qtd_toras?: number
          recebedor_nome?: string | null
          status?: Database["public"]["Enums"]["carga_status"]
          volume_carregado_m3?: number
        }
        Update: {
          atualizado_em?: string
          codigo?: string
          criado_em?: string
          criado_por?: string | null
          data_recebimento?: string | null
          data_saida?: string
          entregue_em?: string | null
          fotos?: string[]
          gps_origem?: string | null
          id?: string
          motorista?: string | null
          observacoes?: string | null
          ordem_colheita_id?: string
          placa_veiculo?: string | null
          qtd_toras?: number
          recebedor_nome?: string | null
          status?: Database["public"]["Enums"]["carga_status"]
          volume_carregado_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "cargas_ordem_colheita_id_fkey"
            columns: ["ordem_colheita_id"]
            isOneToOne: false
            referencedRelation: "ordens_colheita"
            referencedColumns: ["id"]
          },
        ]
      }
      centros_custo: {
        Row: {
          ativo: boolean
          criado_em: string
          id: string
          nome: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          criado_em?: string
          id?: string
          nome: string
          tipo: string
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          id?: string
          nome?: string
          tipo?: string
        }
        Relationships: []
      }
      clientes: {
        Row: {
          ativo: boolean
          atualizado_em: string
          cidade: string | null
          criado_em: string
          criado_por: string | null
          documento: string | null
          email: string | null
          endereco: string | null
          id: string
          limite_credito: number
          nome: string
          observacoes: string | null
          telefone: string | null
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string
          cidade?: string | null
          criado_em?: string
          criado_por?: string | null
          documento?: string | null
          email?: string | null
          endereco?: string | null
          id?: string
          limite_credito?: number
          nome: string
          observacoes?: string | null
          telefone?: string | null
          uf?: string | null
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string
          cidade?: string | null
          criado_em?: string
          criado_por?: string | null
          documento?: string | null
          email?: string | null
          endereco?: string | null
          id?: string
          limite_credito?: number
          nome?: string
          observacoes?: string | null
          telefone?: string | null
          uf?: string | null
        }
        Relationships: []
      }
      codigos_seq: {
        Row: {
          ano: number
          prefixo: string
          ultimo: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          prefixo: string
          ultimo?: number
        }
        Update: {
          ano?: number
          prefixo?: string
          ultimo?: number
        }
        Relationships: []
      }
      contas_bancarias: {
        Row: {
          agencia: string | null
          ativo: boolean
          atualizado_em: string
          banco: string
          conta: string | null
          criado_em: string
          id: string
          observacoes: string | null
          saldo_inicial: number
          tipo: string
        }
        ComputedFields: never
        Insert: {
          agencia?: string | null
          ativo?: boolean
          atualizado_em?: string
          banco: string
          conta?: string | null
          criado_em?: string
          id?: string
          observacoes?: string | null
          saldo_inicial?: number
          tipo?: string
        }
        Update: {
          agencia?: string | null
          ativo?: boolean
          atualizado_em?: string
          banco?: string
          conta?: string | null
          criado_em?: string
          id?: string
          observacoes?: string | null
          saldo_inicial?: number
          tipo?: string
        }
        Relationships: []
      }
      contas_financeiras: {
        Row: {
          atualizado_em: string
          categoria: string | null
          centro_custo_id: string | null
          cliente_id: string | null
          conta_bancaria_id: string | null
          criado_em: string
          data_pagamento: string | null
          descricao: string
          fornecedor: string | null
          id: string
          nf_id: string | null
          observacoes: string | null
          status: string
          tipo: string
          valor: number
          vencimento: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          categoria?: string | null
          centro_custo_id?: string | null
          cliente_id?: string | null
          conta_bancaria_id?: string | null
          criado_em?: string
          data_pagamento?: string | null
          descricao: string
          fornecedor?: string | null
          id?: string
          nf_id?: string | null
          observacoes?: string | null
          status?: string
          tipo: string
          valor?: number
          vencimento: string
        }
        Update: {
          atualizado_em?: string
          categoria?: string | null
          centro_custo_id?: string | null
          cliente_id?: string | null
          conta_bancaria_id?: string | null
          criado_em?: string
          data_pagamento?: string | null
          descricao?: string
          fornecedor?: string | null
          id?: string
          nf_id?: string | null
          observacoes?: string | null
          status?: string
          tipo?: string
          valor?: number
          vencimento?: string
        }
        Relationships: [
          {
            foreignKeyName: "contas_financeiras_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_financeiras_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_financeiras_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contas_financeiras_nf_id_fkey"
            columns: ["nf_id"]
            isOneToOne: false
            referencedRelation: "notas_fiscais"
            referencedColumns: ["id"]
          },
        ]
      }
      divergencias: {
        Row: {
          carga_id: string | null
          codigo: string
          criado_em: string
          descricao: string
          diferenca: number | null
          id: string
          justificativa: string | null
          resolvido_em: string | null
          resolvido_por: string | null
          status: Database["public"]["Enums"]["divergencia_status"]
          tipo: string
        }
        ComputedFields: never
        Insert: {
          carga_id?: string | null
          codigo: string
          criado_em?: string
          descricao: string
          diferenca?: number | null
          id?: string
          justificativa?: string | null
          resolvido_em?: string | null
          resolvido_por?: string | null
          status?: Database["public"]["Enums"]["divergencia_status"]
          tipo: string
        }
        Update: {
          carga_id?: string | null
          codigo?: string
          criado_em?: string
          descricao?: string
          diferenca?: number | null
          id?: string
          justificativa?: string | null
          resolvido_em?: string | null
          resolvido_por?: string | null
          status?: Database["public"]["Enums"]["divergencia_status"]
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "divergencias_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos_qr: {
        Row: {
          codigo: string
          criado_em: string
          descricao: string | null
          etapa: string
          foto_url: string | null
          id: string
          latitude: number | null
          longitude: number | null
          metadata: Json | null
          observacao: string | null
          tipo: string
          usuario_id: string | null
          usuario_nome: string | null
        }
        ComputedFields: never
        Insert: {
          codigo: string
          criado_em?: string
          descricao?: string | null
          etapa: string
          foto_url?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          observacao?: string | null
          tipo: string
          usuario_id?: string | null
          usuario_nome?: string | null
        }
        Update: {
          codigo?: string
          criado_em?: string
          descricao?: string | null
          etapa?: string
          foto_url?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          observacao?: string | null
          tipo?: string
          usuario_id?: string | null
          usuario_nome?: string | null
        }
        Relationships: []
      }
      fazendas: {
        Row: {
          area_ha: number
          atualizado_em: string
          car: string | null
          criado_em: string
          criado_por: string | null
          id: string
          local: string | null
          nome: string
          observacoes: string | null
          proprietario: string | null
          status: Database["public"]["Enums"]["fazenda_status"]
        }
        ComputedFields: never
        Insert: {
          area_ha?: number
          atualizado_em?: string
          car?: string | null
          criado_em?: string
          criado_por?: string | null
          id?: string
          local?: string | null
          nome: string
          observacoes?: string | null
          proprietario?: string | null
          status?: Database["public"]["Enums"]["fazenda_status"]
        }
        Update: {
          area_ha?: number
          atualizado_em?: string
          car?: string | null
          criado_em?: string
          criado_por?: string | null
          id?: string
          local?: string | null
          nome?: string
          observacoes?: string | null
          proprietario?: string | null
          status?: Database["public"]["Enums"]["fazenda_status"]
        }
        Relationships: []
      }
      inventario_parcelas: {
        Row: {
          altura_media_m: number | null
          area_m2: number
          arvores_por_ha: number | null
          criado_em: string
          dap_medio_cm: number | null
          data: string
          fotos: string[] | null
          id: string
          numero: string
          observacoes: string | null
          qtd_arvores: number
          responsavel_id: string | null
          talhao_id: string
          volume_arvore_m3: number | null
        }
        ComputedFields: never
        Insert: {
          altura_media_m?: number | null
          area_m2: number
          arvores_por_ha?: never
          criado_em?: string
          dap_medio_cm?: number | null
          data?: string
          fotos?: string[] | null
          id?: string
          numero: string
          observacoes?: string | null
          qtd_arvores: number
          responsavel_id?: string | null
          talhao_id: string
          volume_arvore_m3?: never
        }
        Update: {
          altura_media_m?: number | null
          area_m2?: number
          arvores_por_ha?: never
          criado_em?: string
          dap_medio_cm?: number | null
          data?: string
          fotos?: string[] | null
          id?: string
          numero?: string
          observacoes?: string | null
          qtd_arvores?: number
          responsavel_id?: string | null
          talhao_id?: string
          volume_arvore_m3?: never
        }
        Relationships: [
          {
            foreignKeyName: "inventario_parcelas_talhao_id_fkey"
            columns: ["talhao_id"]
            isOneToOne: false
            referencedRelation: "talhoes"
            referencedColumns: ["id"]
          },
        ]
      }
      itens_romaneio: {
        Row: {
          comprimento_m: number
          criado_em: string
          descricao: string
          espessura_m: number
          id: string
          largura_m: number
          pecas_por_pacote: number
          qtd_blocos: number
          qtd_pecas: number
          romaneio_id: string
          valor_total: number
          valor_unitario: number
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          comprimento_m?: number
          criado_em?: string
          descricao?: string
          espessura_m?: number
          id?: string
          largura_m?: number
          pecas_por_pacote?: number
          qtd_blocos?: number
          qtd_pecas?: number
          romaneio_id: string
          valor_total?: number
          valor_unitario?: number
          volume_m3?: number
        }
        Update: {
          comprimento_m?: number
          criado_em?: string
          descricao?: string
          espessura_m?: number
          id?: string
          largura_m?: number
          pecas_por_pacote?: number
          qtd_blocos?: number
          qtd_pecas?: number
          romaneio_id?: string
          valor_total?: number
          valor_unitario?: number
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "itens_romaneio_romaneio_id_fkey"
            columns: ["romaneio_id"]
            isOneToOne: false
            referencedRelation: "pacotes_expedicao"
            referencedColumns: ["id"]
          },
        ]
      }
      lotes_patio: {
        Row: {
          atualizado_em: string
          carga_id: string | null
          codigo: string
          comprimento_m: number | null
          criado_em: string
          diametro_cm: number | null
          especie: string | null
          id: string
          localizacao: string | null
          qtd_toras: number
          status: Database["public"]["Enums"]["lote_status"]
          talhao_id: string | null
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          carga_id?: string | null
          codigo: string
          comprimento_m?: number | null
          criado_em?: string
          diametro_cm?: number | null
          especie?: string | null
          id?: string
          localizacao?: string | null
          qtd_toras?: number
          status?: Database["public"]["Enums"]["lote_status"]
          talhao_id?: string | null
          volume_m3?: number
        }
        Update: {
          atualizado_em?: string
          carga_id?: string | null
          codigo?: string
          comprimento_m?: number | null
          criado_em?: string
          diametro_cm?: number | null
          especie?: string | null
          id?: string
          localizacao?: string | null
          qtd_toras?: number
          status?: Database["public"]["Enums"]["lote_status"]
          talhao_id?: string | null
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "lotes_patio_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lotes_patio_talhao_id_fkey"
            columns: ["talhao_id"]
            isOneToOne: false
            referencedRelation: "talhoes"
            referencedColumns: ["id"]
          },
        ]
      }
      movimentacoes: {
        Row: {
          criado_em: string
          destino: string | null
          id: string
          lote_patio_id: string | null
          observacoes: string | null
          origem: string | null
          responsavel_id: string | null
          tipo: string
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          destino?: string | null
          id?: string
          lote_patio_id?: string | null
          observacoes?: string | null
          origem?: string | null
          responsavel_id?: string | null
          tipo: string
          volume_m3?: number
        }
        Update: {
          criado_em?: string
          destino?: string | null
          id?: string
          lote_patio_id?: string | null
          observacoes?: string | null
          origem?: string | null
          responsavel_id?: string | null
          tipo?: string
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "movimentacoes_lote_patio_id_fkey"
            columns: ["lote_patio_id"]
            isOneToOne: false
            referencedRelation: "lotes_patio"
            referencedColumns: ["id"]
          },
        ]
      }
      movimentacoes_caixa: {
        Row: {
          atualizado_em: string
          categoria: string | null
          centro_custo_id: string | null
          conciliado_em: string | null
          conta_bancaria_id: string | null
          conta_id: string | null
          criado_em: string
          data: string
          descricao: string
          forma_pagamento: string | null
          id: string
          observacoes: string | null
          tipo: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          categoria?: string | null
          centro_custo_id?: string | null
          conciliado_em?: string | null
          conta_bancaria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data?: string
          descricao: string
          forma_pagamento?: string | null
          id?: string
          observacoes?: string | null
          tipo: string
          valor?: number
        }
        Update: {
          atualizado_em?: string
          categoria?: string | null
          centro_custo_id?: string | null
          conciliado_em?: string | null
          conta_bancaria_id?: string | null
          conta_id?: string | null
          criado_em?: string
          data?: string
          descricao?: string
          forma_pagamento?: string | null
          id?: string
          observacoes?: string | null
          tipo?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "movimentacoes_caixa_centro_custo_id_fkey"
            columns: ["centro_custo_id"]
            isOneToOne: false
            referencedRelation: "centros_custo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movimentacoes_caixa_conta_bancaria_id_fkey"
            columns: ["conta_bancaria_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movimentacoes_caixa_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "contas_financeiras"
            referencedColumns: ["id"]
          },
        ]
      }
      notas_fiscais: {
        Row: {
          atualizado_em: string
          base_icms: number | null
          carga_id: string | null
          cfop: string | null
          chave_acesso: string | null
          cliente_id: string | null
          criado_em: string
          data_emissao: string
          fornecedor: string | null
          id: string
          natureza_operacao: string | null
          numero: string
          observacoes: string | null
          pdf_url: string | null
          pedido_id: string | null
          serie: string | null
          status: string
          tipo: string
          valor: number
          valor_icms: number | null
          valor_ipi: number | null
          xml_url: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          base_icms?: number | null
          carga_id?: string | null
          cfop?: string | null
          chave_acesso?: string | null
          cliente_id?: string | null
          criado_em?: string
          data_emissao?: string
          fornecedor?: string | null
          id?: string
          natureza_operacao?: string | null
          numero: string
          observacoes?: string | null
          pdf_url?: string | null
          pedido_id?: string | null
          serie?: string | null
          status?: string
          tipo: string
          valor?: number
          valor_icms?: number | null
          valor_ipi?: number | null
          xml_url?: string | null
        }
        Update: {
          atualizado_em?: string
          base_icms?: number | null
          carga_id?: string | null
          cfop?: string | null
          chave_acesso?: string | null
          cliente_id?: string | null
          criado_em?: string
          data_emissao?: string
          fornecedor?: string | null
          id?: string
          natureza_operacao?: string | null
          numero?: string
          observacoes?: string | null
          pdf_url?: string | null
          pedido_id?: string | null
          serie?: string | null
          status?: string
          tipo?: string
          valor?: number
          valor_icms?: number | null
          valor_ipi?: number | null
          xml_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamentos: {
        Row: {
          acrescimo: number
          assinatura_cliente: string | null
          atualizado_em: string
          cliente_documento: string | null
          cliente_email: string | null
          cliente_endereco: string | null
          cliente_id: string | null
          cliente_nome: string
          cliente_telefone: string | null
          codigo: string
          criado_em: string
          desconto: number
          forma_pagamento: string | null
          frete: number
          id: string
          itens: NonNullable<Json>
          observacoes: string | null
          parcelas: number
          status: string
          total_bruto: number
          total_liquido: number
          validade: string | null
          valor_parcela: number
        }
        ComputedFields: never
        Insert: {
          acrescimo?: number
          assinatura_cliente?: string | null
          atualizado_em?: string
          cliente_documento?: string | null
          cliente_email?: string | null
          cliente_endereco?: string | null
          cliente_id?: string | null
          cliente_nome: string
          cliente_telefone?: string | null
          codigo: string
          criado_em?: string
          desconto?: number
          forma_pagamento?: string | null
          frete?: number
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          parcelas?: number
          status?: string
          total_bruto?: number
          total_liquido?: number
          validade?: string | null
          valor_parcela?: number
        }
        Update: {
          acrescimo?: number
          assinatura_cliente?: string | null
          atualizado_em?: string
          cliente_documento?: string | null
          cliente_email?: string | null
          cliente_endereco?: string | null
          cliente_id?: string | null
          cliente_nome?: string
          cliente_telefone?: string | null
          codigo?: string
          criado_em?: string
          desconto?: number
          forma_pagamento?: string | null
          frete?: number
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          parcelas?: number
          status?: string
          total_bruto?: number
          total_liquido?: number
          validade?: string | null
          valor_parcela?: number
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      ordens_colheita: {
        Row: {
          atualizado_em: string
          codigo: string
          criado_em: string
          criado_por: string | null
          data_abertura: string
          data_conclusao: string | null
          id: string
          observacoes: string | null
          responsavel_id: string | null
          status: Database["public"]["Enums"]["oc_status"]
          talhao_id: string
          volume_colhido_m3: number
          volume_previsto_m3: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          codigo: string
          criado_em?: string
          criado_por?: string | null
          data_abertura?: string
          data_conclusao?: string | null
          id?: string
          observacoes?: string | null
          responsavel_id?: string | null
          status?: Database["public"]["Enums"]["oc_status"]
          talhao_id: string
          volume_colhido_m3?: number
          volume_previsto_m3?: number
        }
        Update: {
          atualizado_em?: string
          codigo?: string
          criado_em?: string
          criado_por?: string | null
          data_abertura?: string
          data_conclusao?: string | null
          id?: string
          observacoes?: string | null
          responsavel_id?: string | null
          status?: Database["public"]["Enums"]["oc_status"]
          talhao_id?: string
          volume_colhido_m3?: number
          volume_previsto_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "ordens_colheita_talhao_id_fkey"
            columns: ["talhao_id"]
            isOneToOne: false
            referencedRelation: "talhoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ordens_producao: {
        Row: {
          atualizado_em: string
          codigo: string
          criado_em: string
          data_abertura: string
          data_conclusao: string | null
          id: string
          lote_patio_id: string
          observacoes: string | null
          rendimento_pct: number | null
          responsavel_id: string | null
          status: Database["public"]["Enums"]["op_status"]
          volume_entrada_m3: number
          volume_perda_m3: number
          volume_produzido_m3: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          codigo: string
          criado_em?: string
          data_abertura?: string
          data_conclusao?: string | null
          id?: string
          lote_patio_id: string
          observacoes?: string | null
          rendimento_pct?: never
          responsavel_id?: string | null
          status?: Database["public"]["Enums"]["op_status"]
          volume_entrada_m3?: number
          volume_perda_m3?: number
          volume_produzido_m3?: number
        }
        Update: {
          atualizado_em?: string
          codigo?: string
          criado_em?: string
          data_abertura?: string
          data_conclusao?: string | null
          id?: string
          lote_patio_id?: string
          observacoes?: string | null
          rendimento_pct?: never
          responsavel_id?: string | null
          status?: Database["public"]["Enums"]["op_status"]
          volume_entrada_m3?: number
          volume_perda_m3?: number
          volume_produzido_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "ordens_producao_lote_patio_id_fkey"
            columns: ["lote_patio_id"]
            isOneToOne: false
            referencedRelation: "lotes_patio"
            referencedColumns: ["id"]
          },
        ]
      }
      pacotes_expedicao: {
        Row: {
          atualizado_em: string
          cliente_nome: string | null
          codigo: string
          comprimento_m: number | null
          credito_debitado: number | null
          criado_em: string
          data_saida_carga: string | null
          descricao: string
          espessura_cm: number | null
          exibir_acerto_financeiro: boolean
          expedido_em: string | null
          forma_pagamento: string | null
          id: string
          largura_cm: number | null
          observacoes: string | null
          operador_nome: string | null
          pecas_por_pacote: number | null
          pedido_id: string | null
          placa_caminhao: string | null
          preco_final: number | null
          produto_acabado_id: string | null
          qtd_blocos: number
          qtd_blocos_expedida: number | null
          qtd_pecas: number
          qtd_pecas_expedida: number | null
          quantidade_expedida: number | null
          quantidade_venda: number | null
          situacao_pagamento: string
          status: string
          tipo_carga: string | null
          token: string
          unidade_venda: string | null
          valor_previsto: number | null
          valor_total: number | null
          valor_unitario: number | null
          volume_expedido_m3: number | null
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          cliente_nome?: string | null
          codigo: string
          comprimento_m?: number | null
          credito_debitado?: number | null
          criado_em?: string
          data_saida_carga?: string | null
          descricao: string
          espessura_cm?: number | null
          exibir_acerto_financeiro?: boolean
          expedido_em?: string | null
          forma_pagamento?: string | null
          id?: string
          largura_cm?: number | null
          observacoes?: string | null
          operador_nome?: string | null
          pecas_por_pacote?: number | null
          pedido_id?: string | null
          placa_caminhao?: string | null
          preco_final?: number | null
          produto_acabado_id?: string | null
          qtd_blocos?: number
          qtd_blocos_expedida?: number | null
          qtd_pecas?: number
          qtd_pecas_expedida?: number | null
          quantidade_expedida?: number | null
          quantidade_venda?: number | null
          situacao_pagamento?: string
          status?: string
          tipo_carga?: string | null
          token?: string
          unidade_venda?: string | null
          valor_previsto?: number | null
          valor_total?: number | null
          valor_unitario?: number | null
          volume_expedido_m3?: number | null
          volume_m3?: number
        }
        Update: {
          atualizado_em?: string
          cliente_nome?: string | null
          codigo?: string
          comprimento_m?: number | null
          credito_debitado?: number | null
          criado_em?: string
          data_saida_carga?: string | null
          descricao?: string
          espessura_cm?: number | null
          exibir_acerto_financeiro?: boolean
          expedido_em?: string | null
          forma_pagamento?: string | null
          id?: string
          largura_cm?: number | null
          observacoes?: string | null
          operador_nome?: string | null
          pecas_por_pacote?: number | null
          pedido_id?: string | null
          placa_caminhao?: string | null
          preco_final?: number | null
          produto_acabado_id?: string | null
          qtd_blocos?: number
          qtd_blocos_expedida?: number | null
          qtd_pecas?: number
          qtd_pecas_expedida?: number | null
          quantidade_expedida?: number | null
          quantidade_venda?: number | null
          situacao_pagamento?: string
          status?: string
          tipo_carga?: string | null
          token?: string
          unidade_venda?: string | null
          valor_previsto?: number | null
          valor_total?: number | null
          valor_unitario?: number | null
          volume_expedido_m3?: number | null
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "pacotes_expedicao_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pacotes_expedicao_produto_acabado_id_fkey"
            columns: ["produto_acabado_id"]
            isOneToOne: false
            referencedRelation: "produtos_acabados"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos: {
        Row: {
          atualizado_em: string
          cliente_id: string
          codigo: string
          criado_em: string
          criado_por: string | null
          data: string
          data_entrega: string | null
          descricao: string | null
          id: string
          itens: NonNullable<Json>
          observacoes: string | null
          pagamento: string | null
          qtd_blocos: number
          qtd_itens: number
          qtd_pecas: number
          quantidade_venda: number
          situacao_pagamento: string
          status: string
          tipo_carga: string
          unidade_venda: string
          valor_total: number
          valor_unitario: number
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          cliente_id: string
          codigo: string
          criado_em?: string
          criado_por?: string | null
          data?: string
          data_entrega?: string | null
          descricao?: string | null
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          pagamento?: string | null
          qtd_blocos?: number
          qtd_itens?: number
          qtd_pecas?: number
          quantidade_venda?: number
          situacao_pagamento?: string
          status?: string
          tipo_carga?: string
          unidade_venda?: string
          valor_total?: number
          valor_unitario?: number
          volume_m3?: number
        }
        Update: {
          atualizado_em?: string
          cliente_id?: string
          codigo?: string
          criado_em?: string
          criado_por?: string | null
          data?: string
          data_entrega?: string | null
          descricao?: string | null
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          pagamento?: string | null
          qtd_blocos?: number
          qtd_itens?: number
          qtd_pecas?: number
          quantidade_venda?: number
          situacao_pagamento?: string
          status?: string
          tipo_carga?: string
          unidade_venda?: string
          valor_total?: number
          valor_unitario?: number
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos_acabados: {
        Row: {
          codigo: string
          criado_em: string
          descricao: string
          dimensoes: string | null
          id: string
          ordem_producao_id: string
          qtd_pecas: number
          status: string
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          codigo: string
          criado_em?: string
          descricao: string
          dimensoes?: string | null
          id?: string
          ordem_producao_id: string
          qtd_pecas?: number
          status?: string
          volume_m3?: number
        }
        Update: {
          codigo?: string
          criado_em?: string
          descricao?: string
          dimensoes?: string | null
          id?: string
          ordem_producao_id?: string
          qtd_pecas?: number
          status?: string
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "produtos_acabados_ordem_producao_id_fkey"
            columns: ["ordem_producao_id"]
            isOneToOne: false
            referencedRelation: "ordens_producao"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          atualizado_em: string
          criado_em: string
          email: string
          id: string
          nome: string
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          criado_em?: string
          email: string
          id: string
          nome: string
          telefone?: string | null
        }
        Update: {
          atualizado_em?: string
          criado_em?: string
          email?: string
          id?: string
          nome?: string
          telefone?: string | null
        }
        Relationships: []
      }
      qr_acessos: {
        Row: {
          codigo: string
          criado_em: string
          token: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          criado_em?: string
          token?: string
        }
        Update: {
          codigo?: string
          criado_em?: string
          token?: string
        }
        Relationships: []
      }
      recebimentos_patio: {
        Row: {
          carga_id: string
          conferente_id: string | null
          criado_em: string
          data: string
          divergencia_toras: number
          divergencia_volume_m3: number
          fotos: string[]
          id: string
          observacoes: string | null
          qtd_toras_recebida: number
          volume_recebido_m3: number
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          conferente_id?: string | null
          criado_em?: string
          data?: string
          divergencia_toras?: number
          divergencia_volume_m3?: number
          fotos?: string[]
          id?: string
          observacoes?: string | null
          qtd_toras_recebida?: number
          volume_recebido_m3?: number
        }
        Update: {
          carga_id?: string
          conferente_id?: string | null
          criado_em?: string
          data?: string
          divergencia_toras?: number
          divergencia_volume_m3?: number
          fotos?: string[]
          id?: string
          observacoes?: string | null
          qtd_toras_recebida?: number
          volume_recebido_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_patio_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: true
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      recibos: {
        Row: {
          cliente_documento: string | null
          cliente_endereco: string | null
          cliente_id: string | null
          cliente_nome: string
          criado_em: string
          criado_por: string | null
          data_pagamento: string
          documento_fiscal: string | null
          forma_pagamento: string
          id: string
          numero: string
          observacoes: string | null
          referencia: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          cliente_documento?: string | null
          cliente_endereco?: string | null
          cliente_id?: string | null
          cliente_nome: string
          criado_em?: string
          criado_por?: string | null
          data_pagamento: string
          documento_fiscal?: string | null
          forma_pagamento?: string
          id?: string
          numero: string
          observacoes?: string | null
          referencia?: string
          valor?: number
        }
        Update: {
          cliente_documento?: string | null
          cliente_endereco?: string | null
          cliente_id?: string | null
          cliente_nome?: string
          criado_em?: string
          criado_por?: string | null
          data_pagamento?: string
          documento_fiscal?: string | null
          forma_pagamento?: string
          id?: string
          numero?: string
          observacoes?: string | null
          referencia?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "recibos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      talhoes: {
        Row: {
          ano_plantio: number | null
          area_ha: number
          atualizado_em: string
          codigo: string
          criado_em: string
          criado_por: string | null
          espacamento: string | null
          especie: string
          fazenda_id: string
          id: string
          observacoes: string | null
          status: Database["public"]["Enums"]["talhao_status"]
          volume_estimado_m3: number
        }
        ComputedFields: never
        Insert: {
          ano_plantio?: number | null
          area_ha?: number
          atualizado_em?: string
          codigo: string
          criado_em?: string
          criado_por?: string | null
          espacamento?: string | null
          especie: string
          fazenda_id: string
          id?: string
          observacoes?: string | null
          status?: Database["public"]["Enums"]["talhao_status"]
          volume_estimado_m3?: number
        }
        Update: {
          ano_plantio?: number | null
          area_ha?: number
          atualizado_em?: string
          codigo?: string
          criado_em?: string
          criado_por?: string | null
          espacamento?: string | null
          especie?: string
          fazenda_id?: string
          id?: string
          observacoes?: string | null
          status?: Database["public"]["Enums"]["talhao_status"]
          volume_estimado_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "talhoes_fazenda_id_fkey"
            columns: ["fazenda_id"]
            isOneToOne: false
            referencedRelation: "fazendas"
            referencedColumns: ["id"]
          },
        ]
      }
      toras: {
        Row: {
          codigo: string
          comprimento_m: number
          criado_em: string
          diametro_cm: number
          entrada_em: string
          especie: string
          id: string
          observacoes: string | null
          patio: string | null
          quantidade: number
          status: string
          talhao_id: string | null
          valor: number | null
          volume_m3: number
        }
        ComputedFields: never
        Insert: {
          codigo: string
          comprimento_m: number
          criado_em?: string
          diametro_cm: number
          entrada_em?: string
          especie?: string
          id?: string
          observacoes?: string | null
          patio?: string | null
          quantidade?: number
          status?: string
          talhao_id?: string | null
          valor?: number | null
          volume_m3?: number
        }
        Update: {
          codigo?: string
          comprimento_m?: number
          criado_em?: string
          diametro_cm?: number
          entrada_em?: string
          especie?: string
          id?: string
          observacoes?: string | null
          patio?: string | null
          quantidade?: number
          status?: string
          talhao_id?: string | null
          valor?: number | null
          volume_m3?: number
        }
        Relationships: [
          {
            foreignKeyName: "toras_talhao_id_fkey"
            columns: ["talhao_id"]
            isOneToOne: false
            referencedRelation: "talhoes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          criado_em: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          criado_em?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      emitir_acesso_qr: { Args: { _codigo: string }; Returns: string }
      gerar_romaneio_pedido: {
        Args: { _pedido_id: string }
        Returns: {
          codigo: string
          id: string
        }[]
      }
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      proximo_codigo: { Args: { _prefixo: string }; Returns: string }
    }
    Enums: {
      app_role:
        | "admin"
        | "gestor"
        | "campo"
        | "patio"
        | "serraria"
        | "comercial"
      carga_status: "em_transito" | "recebida" | "divergente" | "cancelada"
      divergencia_status: "aberta" | "justificada" | "resolvida"
      fazenda_status: "ativa" | "inativa" | "manejo"
      lote_status: "disponivel" | "em_producao" | "consumido"
      oc_status: "aberta" | "em_execucao" | "concluida" | "cancelada"
      op_status: "aberta" | "em_execucao" | "concluida" | "cancelada"
      talhao_status:
        | "em_crescimento"
        | "pronto_corte"
        | "em_corte"
        | "cortado"
        | "finalizado"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "gestor", "campo", "patio", "serraria", "comercial"],
      carga_status: ["em_transito", "recebida", "divergente", "cancelada"],
      divergencia_status: ["aberta", "justificada", "resolvida"],
      fazenda_status: ["ativa", "inativa", "manejo"],
      lote_status: ["disponivel", "em_producao", "consumido"],
      oc_status: ["aberta", "em_execucao", "concluida", "cancelada"],
      op_status: ["aberta", "em_execucao", "concluida", "cancelada"],
      talhao_status: [
        "em_crescimento",
        "pronto_corte",
        "em_corte",
        "cortado",
        "finalizado",
      ],
    },
  },
} as const
