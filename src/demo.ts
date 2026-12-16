// demo.ts — demonstração determinística e offline do ARA 145.
import { entradaDemo, planejar } from "./financas.ts";

export function executarDemo(): Record<string, unknown> {
  const plano = planejar(entradaDemo());
  return {
    agente: "ara145",
    titulo: "Finanças do Zero — demonstração",
    dataReferencia: "2026-12-16",
    aviso: "Conteúdo educacional; não é recomendação de investimento.",
    plano,
  };
}

const brl = (v: number) => `R$ ${v.toFixed(2)}`;

export function relatorioDemo(): string {
  const p = planejar(entradaDemo());
  const linhas = [
    "ARA 145 · Finanças do Zero — demonstração (orçamento fictício, 2026-12-16)",
    `Renda mensal: ${brl(p.renda)}`,
    "",
    "Orçamento 50/30/20 (atual × meta):",
    `  Essenciais  ${brl(p.totais.essenciais).padStart(10)}  (${p.percentuais.essenciais}%)  meta ${brl(p.metas.essenciais)}`,
    `  Desejos     ${brl(p.totais.desejos).padStart(10)}  (${p.percentuais.desejos}%)  meta ${brl(p.metas.desejos)}`,
    `  Poupança    ${brl(p.totais.poupanca).padStart(10)}  (${p.percentuais.poupanca}%)  meta ${brl(p.metas.poupanca)}`,
    `  Sobra sem destino: ${brl(p.sobra)}`,
    "",
    `Reserva: ${brl(p.reserva.atual)} de ${brl(p.reserva.metaValor)} ` +
      `(${p.reserva.metaMeses} meses de essenciais) — pronta em ${p.reserva.mesesParaMeta} meses ` +
      `guardando ${brl(p.reserva.aporteConsiderado)}/mês`,
    `Projeção educacional a ${(p.projecao.taxaAnual * 100).toFixed(0)}% ao ano (hipótese, sem garantia): ` +
      `${brl(p.projecao.em12Meses)} em 12 meses · ${brl(p.projecao.em60Meses)} em 60 meses`,
    "",
    ...p.leitura.map((l) => `• ${l}`),
  ];
  return linhas.join("\n") + "\n";
}
