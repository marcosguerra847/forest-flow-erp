import test from "node:test";
import assert from "node:assert/strict";
import { calcularPrecoFinalComCredito, lerValorMonetario, obterAcertoRomaneio } from "./romaneio-acerto.ts";

test("o sistema debita somente o crédito informado e calcula o preço final", () => {
  assert.equal(calcularPrecoFinalComCredito(1000, 200), 800);
  assert.equal(calcularPrecoFinalComCredito(1234.56, 234.56), 1000);
  assert.equal(calcularPrecoFinalComCredito(1000, 0), 1000);
});

test("o crédito não pode ser negativo nem maior que o valor total", () => {
  assert.ok(Number.isNaN(calcularPrecoFinalComCredito(1000, -1)));
  assert.ok(Number.isNaN(calcularPrecoFinalComCredito(1000, 1000.01)));
  assert.equal(calcularPrecoFinalComCredito(1000, 1000), 0);
});

test("preço final e crédito aceitam vírgula e separador de milhar", () => {
  assert.equal(lerValorMonetario("8.000,00"), 8000);
  assert.equal(lerValorMonetario("200,50"), 200.5);
  assert.equal(lerValorMonetario("R$ 1.234,56"), 1234.56);
  assert.equal(lerValorMonetario("8000"), 8000);
  assert.equal(lerValorMonetario(""), 0);
  assert.ok(Number.isNaN(lerValorMonetario("abc")));
});

test("romaneio sem a opção ativada não mostra preço final nem crédito", () => {
  assert.equal(obterAcertoRomaneio({}), null);
  assert.equal(obterAcertoRomaneio({
    exibir_acerto_financeiro: false,
    preco_final: 8000,
    credito_debitado: 2000,
  }), null);
});

test("romaneio com a opção mostra o preço final calculado e o crédito debitado", () => {
  assert.deepEqual(obterAcertoRomaneio({
    exibir_acerto_financeiro: true,
    preco_final: 8000,
    credito_debitado: 2000,
  }), { precoFinal: 8000, creditoDebitado: 2000 });
});

test("crédito não informado é exibido como zero sem alterar o preço final", () => {
  assert.deepEqual(obterAcertoRomaneio({
    exibir_acerto_financeiro: true,
    preco_final: 1234.56,
  }), { precoFinal: 1234.56, creditoDebitado: 0 });
});

test("acerto incompleto ou negativo não aparece na nota", () => {
  assert.equal(obterAcertoRomaneio({ exibir_acerto_financeiro: true }), null);
  assert.equal(obterAcertoRomaneio({
    exibir_acerto_financeiro: true,
    preco_final: -1,
    credito_debitado: 0,
  }), null);
});
