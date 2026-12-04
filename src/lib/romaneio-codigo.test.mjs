import { test } from "node:test";
import assert from "node:assert/strict";
import { decidirCodigoRomaneio } from "./romaneio-codigo.ts";

test("romaneio novo sem número digitado pede geração automática", () => {
  assert.deepEqual(decidirCodigoRomaneio(null, "", true), { acao: "gerar" });
  assert.deepEqual(decidirCodigoRomaneio(null, "   ", true), { acao: "gerar" });
});

test("romaneio novo usa o número digitado", () => {
  assert.deepEqual(decidirCodigoRomaneio(null, " 1523 ", true), {
    acao: "definir",
    codigo: "1523",
  });
});

test("romaneio existente mantém o número quando o campo fica em branco", () => {
  assert.deepEqual(decidirCodigoRomaneio("PX-2026-0090", "", false), {
    acao: "manter",
  });
});

test("romaneio existente mantém o número quando nada foi alterado", () => {
  assert.deepEqual(decidirCodigoRomaneio("PX-2026-0090", "PX-2026-0090", false), {
    acao: "manter",
  });
  assert.deepEqual(
    decidirCodigoRomaneio("PX-2026-0090", "  PX-2026-0090  ", false),
    { acao: "manter" },
  );
});

test("romaneio existente troca de número quando outro foi digitado", () => {
  assert.deepEqual(decidirCodigoRomaneio("PX-2026-0090", "1523", false), {
    acao: "definir",
    codigo: "1523",
  });
});
