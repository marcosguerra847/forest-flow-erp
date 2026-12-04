export type DecisaoCodigoRomaneio =
  | { acao: "manter" }
  | { acao: "definir"; codigo: string }
  | { acao: "gerar" };

/**
 * Decide o número de um romaneio a partir do que foi digitado.
 *
 * - Novo romaneio: usa o número digitado ou gera um automático.
 * - Romaneio existente: mantém o número atual quando o campo fica em branco
 *   ou quando nada mudou; só troca se um número diferente foi digitado.
 */
export function decidirCodigoRomaneio(
  codigoAtual: string | null | undefined,
  digitado: string,
  criando: boolean,
): DecisaoCodigoRomaneio {
  const manual = digitado.trim();

  if (criando) {
    return manual ? { acao: "definir", codigo: manual } : { acao: "gerar" };
  }

  const atual = codigoAtual?.trim() ?? "";
  if (!manual || manual === atual) return { acao: "manter" };

  return { acao: "definir", codigo: manual };
}
