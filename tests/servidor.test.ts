import assert from "node:assert/strict";
import { test, before, after } from "node:test";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  base = `http://127.0.0.1:${typeof endereco === "object" && endereco ? endereco.port : 0}`;
});
after(() => servidor.close());

test("GET /api/health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara145", porta: 1450 });
});

test("GET /api/demo traz o plano da demo", async () => {
  const d = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(d.agente, "ara145");
  assert.equal(d.plano.sobra, 700);
});

test("POST /api/planejar monta o orçamento", async () => {
  const r = await fetch(`${base}/api/planejar`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      renda: 5000,
      despesas: [{ nome: "Aluguel", valor: 1800 }, { nome: "Delivery", valor: 400 }],
      reservaAtual: 1000,
    }),
  });
  const d = await r.json();
  assert.equal(d.totais.essenciais, 1800);
  assert.equal(d.totais.desejos, 400);
  assert.equal(d.sobra, 2800);
});

test("POST inválido devolve 400 e rota desconhecida 404", async () => {
  const ruim = await fetch(`${base}/api/planejar`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ renda: 0, despesas: [] }),
  });
  assert.equal(ruim.status, 400);
  assert.equal((await fetch(`${base}/nada`)).status, 404);
});

test("página inicial traz a rosca e o aviso educacional", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.match(html, /Finanças do Zero/);
  assert.match(html, /arco-essenciais/);
  assert.match(html, /Não é recomendação de investimento/);
});
