<p align="center"><img src="assets/demo.gif" alt="ARA 145 Finanças do Zero em ação: a fatia da poupança crescendo até a meta" width="820"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo do ARA 145" width="110"></p>

<h1 align="center">ARA 145 · Finanças do Zero</h1>

<p align="center"><b>Orçamento, reserva e primeiros investimentos.</b><br>
Monte o orçamento 50/30/20 com sliders, descubra a sobra sem destino,
calcule em quantos meses a reserva de emergência fica pronta e entenda
os juros compostos — sem jargão, tudo offline.</p>

<p align="center"><img src="assets/print.png" alt="Print do dashboard verde com a rosca do orçamento" width="820"></p>

## O que ele faz

- **Orçamento 50/30/20**: essenciais, desejos e poupança comparados à
  meta, com classificação automática das despesas pelo nome
  (aluguel → essenciais, delivery → desejos, reserva → poupança).
- **Sobra sem destino** em número grande — o dinheiro que some se não
  ganhar um nome, e o alerta quando o mês fecha no vermelho.
- **Reserva de emergência**: meta em meses de gastos essenciais, barra
  de progresso e prazo conforme o aporte mensal.
- **Juros compostos com aportes**: projeção educacional em 12 e 60
  meses a partir de uma taxa hipotética.
- **Cenários prontos**: orçamento da demo, meta 50/30/20 e mês
  apertado, para comparar sem digitar nada.
- **CLI + API JSON** locais, sem conta, sem nuvem, sem telemetria.

> **Ressalva importante:** este agente é **educacional** — serve para
> organizar o orçamento e entender os conceitos. **Não é recomendação
> de investimento.** Projeções usam uma taxa hipotética constante, sem
> garantia de retorno; investimentos reais têm risco, taxas e impostos.

## Demonstração

Saída real de `./bin/ara145 demo` (determinística, offline):

```text
ARA 145 · Finanças do Zero — demonstração (orçamento fictício, 2026-12-16)
Renda mensal: R$ 6000.00

Orçamento 50/30/20 (atual × meta):
  Essenciais  R$ 3500.00  (58.33%)  meta R$ 3000.00
  Desejos     R$ 1200.00  (20%)  meta R$ 1800.00
  Poupança     R$ 600.00  (10%)  meta R$ 1200.00
  Sobra sem destino: R$ 700.00

Reserva: R$ 4200.00 de R$ 21000.00 (6 meses de essenciais) — pronta em 13 meses guardando R$ 1300.00/mês
Projeção educacional a 10% ao ano (hipótese, sem garantia): R$ 20922.70 em 12 meses · R$ 106293.74 em 60 meses
```

<p align="center"><img src="assets/grafico.svg" alt="Rosca do orçamento da demo, gerada pelo próprio código" width="820"></p>

## Como rodar

Requer Node 22+ (type stripping nativo). Zero dependências.

```sh
./bin/ara145 demo                            # demonstração
./bin/ara145 planejar exemplo/orcamento.json # plano do exemplo
./bin/ara145 grafico assets/grafico.svg      # regenera o gráfico
./bin/ara145 serve                           # http://127.0.0.1:1450/
make check                                   # testes + gráfico byte a byte
```

A entrada é `{"renda": 6000, "despesas": [{"nome": "Aluguel",
"valor": 1600}], "reservaAtual": 4200, "metaReservaMeses": 6}`.

## API local (127.0.0.1:1450)

| Rota | Descrição |
| --- | --- |
| `GET /` | página da rosca e dos sliders |
| `GET /api/health` | `{"ok":true,"agente":"ara145","porta":1450}` |
| `GET /api/demo` | demonstração em JSON |
| `POST /api/planejar` | plano completo do orçamento enviado |

## Testes

```sh
node --test tests/*.test.ts   # 14 testes: núcleo, reserva, projeção e servidor
```

## Privacidade

Servidor só em `127.0.0.1`, sem rede externa, sem CDN, sem telemetria.
Seu orçamento não sai desta máquina.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
