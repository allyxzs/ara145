import assert from "node:assert/strict";
import { test } from "node:test";
import {
  classificarDespesa, entradaDemo, mesesParaReserva, planejar, projetar,
} from "../src/financas.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("classificação de despesas por nome", () => {
  assert.equal(classificarDespesa("Aluguel"), "essenciais");
  assert.equal(classificarDespesa("Conta de luz"), "essenciais");
  assert.equal(classificarDespesa("Delivery de sexta"), "desejos");
  assert.equal(classificarDespesa("Reserva de emergência"), "poupanca");
  assert.equal(classificarDespesa("Streaming"), "desejos");
});

test("demo: totais, percentuais e sobra", () => {
  const p = planejar(entradaDemo());
  assert.equal(p.totais.essenciais, 3500);
  assert.equal(p.totais.desejos, 1200);
  assert.equal(p.totais.poupanca, 600);
  assert.equal(p.sobra, 700);
  assert.equal(p.percentuais.essenciais, 58.33);
  assert.equal(p.metas.essenciais, 3000);
  assert.equal(p.metas.poupanca, 1200);
});

test("demo: reserva de 6 meses pronta em 13 meses", () => {
  const p = planejar(entradaDemo());
  assert.equal(p.reserva.metaValor, 21000);
  assert.equal(p.reserva.aporteConsiderado, 1300); // sobra + poupança atual
  assert.equal(p.reserva.mesesParaMeta, 13);
});

test("orçamento exatamente 50/30/20 não tem desvio", () => {
  const p = planejar({
    renda: 5000,
    despesas: [
      { nome: "Essenciais", valor: 2500, categoria: "essenciais" },
      { nome: "Desejos", valor: 1500, categoria: "desejos" },
      { nome: "Poupança", valor: 1000, categoria: "poupanca" },
    ],
  });
  assert.deepEqual(p.desvios, { essenciais: 0, desejos: 0, poupanca: 0 });
  assert.equal(p.sobra, 0);
});

test("mês no vermelho é apontado na leitura", () => {
  const p = planejar({
    renda: 3000,
    despesas: [{ nome: "Aluguel", valor: 2200 }, { nome: "Mercado", valor: 1200 }],
  });
  assert.equal(p.sobra, -400);
  assert.match(p.leitura.join(" "), /vermelho/);
});

test("meses para reserva: casos de borda", () => {
  assert.equal(mesesParaReserva(21000, 21000, 0), 0);
  assert.equal(mesesParaReserva(0, 21000, 0), null);
  assert.equal(mesesParaReserva(0, 1000, 300), 4);
});

test("projeção com juros compostos e aportes", () => {
  assert.equal(projetar(1000, 0, 0, 12), 1000);
  assert.equal(projetar(0, 100, 0, 12), 1200);
  const comJuros = projetar(0, 500, 0.10, 60);
  assert.ok(comJuros > 500 * 60, `com juros ${comJuros} deveria superar os aportes`);
  assert.throws(() => projetar(0, 100, 0.1, -1));
});

test("entradas inválidas são rejeitadas", () => {
  assert.throws(() => planejar({ renda: 0, despesas: [] }));
  assert.throws(() => planejar({ renda: 5000, despesas: [{ nome: "", valor: 10 }] }));
  assert.throws(() => planejar({ renda: 5000, despesas: [{ nome: "X", valor: -5 }] }));
});

test("demo e gráfico são determinísticos", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.match(relatorioDemo(), /Finanças do Zero/);
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.match(gerarGrafico(), /<svg/);
});
