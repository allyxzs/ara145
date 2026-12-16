// main.ts — CLI do ARA 145 Finanças do Zero.
//   bin/ara145 demo [--json]
//   bin/ara145 planejar <orcamento.json> [--json]
//   bin/ara145 grafico [arquivo.svg]
//   bin/ara145 serve [--porta 1450]
//   bin/ara145 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { VERSAO, planejar } from "./financas.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { PORTA_PADRAO, servir } from "./servidor.ts";

const AJUDA = `ARA 145 · Finanças do Zero ${VERSAO}
Orçamento, reserva e primeiros investimentos — sem sair desta máquina.
Conteúdo educacional; não é recomendação de investimento.

Comandos:
  demo [--json]                demonstração determinística offline
  planejar <orcamento.json>    {"renda": 6000, "despesas": [{"nome":
                               "Aluguel", "valor": 1600}], "reservaAtual": 4200}
  grafico [arquivo.svg]        rosca do orçamento da demo em SVG
  serve [--porta 1450]         página + API em 127.0.0.1
  --version                    versão
`;

const brl = (v: number) => `R$ ${v.toFixed(2)}`;

export function executar(argv: string[]): number {
  const [comando, ...resto] = argv;
  try {
    switch (comando) {
      case "--version":
      case "-v":
        console.log(`ara145 ${VERSAO}`);
        return 0;
      case "demo":
        console.log(resto.includes("--json")
          ? JSON.stringify(executarDemo(), null, 2)
          : relatorioDemo().trimEnd());
        return 0;
      case "planejar": {
        const arquivo = resto.find((a) => !a.startsWith("--"));
        if (!arquivo) throw new Error("uso: planejar <orcamento.json>");
        const entrada = JSON.parse(readFileSync(arquivo, "utf-8"));
        const p = planejar(entrada);
        if (resto.includes("--json")) {
          console.log(JSON.stringify(p, null, 2));
        } else {
          console.log(`Renda ${brl(p.renda)} · essenciais ${brl(p.totais.essenciais)} ` +
            `(${p.percentuais.essenciais}%) · desejos ${brl(p.totais.desejos)} ` +
            `(${p.percentuais.desejos}%) · poupança ${brl(p.totais.poupanca)} ` +
            `(${p.percentuais.poupanca}%) · sobra ${brl(p.sobra)}`);
          console.log(`Reserva: ${brl(p.reserva.atual)} de ${brl(p.reserva.metaValor)}` +
            (p.reserva.mesesParaMeta === null
              ? " — sem aporte, não sai do lugar"
              : ` — completa em ${p.reserva.mesesParaMeta} meses`));
          for (const linha of p.leitura) console.log(`• ${linha}`);
        }
        return 0;
      }
      case "grafico": {
        const svg = gerarGrafico();
        const destino = resto.find((a) => !a.startsWith("--"));
        if (destino) writeFileSync(destino, svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        const i = resto.indexOf("--porta");
        servir(i >= 0 ? Number(resto[i + 1]) : PORTA_PADRAO);
        return 0;
      }
      default:
        console.log(AJUDA);
        return comando ? 2 : 0;
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = executar(process.argv.slice(2));
}
