ALTER TABLE public.pacotes_expedicao
  ADD COLUMN exibir_acerto_financeiro boolean NOT NULL DEFAULT false,
  ADD COLUMN preco_final numeric,
  ADD COLUMN credito_debitado numeric;

ALTER TABLE public.pacotes_expedicao
  ADD CONSTRAINT pacotes_expedicao_preco_final_positivo CHECK (preco_final IS NULL OR preco_final >= 0),
  ADD CONSTRAINT pacotes_expedicao_credito_debitado_positivo CHECK (credito_debitado IS NULL OR credito_debitado >= 0);

COMMENT ON COLUMN public.pacotes_expedicao.exibir_acerto_financeiro IS 'Quando verdadeiro, mostra preço final e crédito debitado na nota e no romaneio público.';
COMMENT ON COLUMN public.pacotes_expedicao.preco_final IS 'Preço final digitado pelo usuário, já considerando o crédito debitado.';
COMMENT ON COLUMN public.pacotes_expedicao.credito_debitado IS 'Crédito do cliente utilizado neste romaneio; não altera o valor original da carga.';