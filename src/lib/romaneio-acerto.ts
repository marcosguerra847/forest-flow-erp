export type AcertoFinanceiroRomaneio = {
  exibir_acerto_financeiro?: boolean | null;
  preco_final?: number | null;
  credito_debitado?: number | null;
};

export type ResumoAcertoRomaneio = {
  creditoDebitado: number;
  precoFinal: number;
};

/** Lê valores no formato brasileiro, inclusive com separador de milhar. */
export function lerValorMonetario(valor: string): number {
  const texto = valor.trim().replace(/^R\$\s*/, "").replace(/\s/g, "");
  if (!texto) return 0;

  const normalizado = texto.includes(",")
    ? texto.replace(/\./g, "").replace(",", ".")
    : texto;
  return Number(normalizado);
}

/** Debita o crédito do valor total e devolve o preço final em reais. */
export function calcularPrecoFinalComCredito(
  valorTotal: number,
  creditoDebitado: number,
): number {
  const total = Number(valorTotal);
  const credito = Number(creditoDebitado);

  if (
    !Number.isFinite(total) ||
    !Number.isFinite(credito) ||
    total < 0 ||
    credito < 0 ||
    credito > total
  ) {
    return Number.NaN;
  }

  return Number((total - credito).toFixed(2));
}

/**
 * O acerto é estritamente opcional: romaneios sem a opção ativada não expõem
 * preço final nem crédito, mesmo que existam valores antigos preenchidos.
 */
export function obterAcertoRomaneio(
  romaneio: AcertoFinanceiroRomaneio,
): ResumoAcertoRomaneio | null {
  if (!romaneio.exibir_acerto_financeiro || romaneio.preco_final == null) {
    return null;
  }

  const precoFinal = Number(romaneio.preco_final);
  const creditoDebitado = Number(romaneio.credito_debitado ?? 0);

  if (
    !Number.isFinite(precoFinal) ||
    !Number.isFinite(creditoDebitado) ||
    precoFinal < 0 ||
    creditoDebitado < 0
  ) {
    return null;
  }

  return { creditoDebitado, precoFinal };
}
