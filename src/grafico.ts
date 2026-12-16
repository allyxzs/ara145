// grafico.ts — SVG determinístico: rosca do orçamento da demo
// (essenciais, desejos, poupança e sobra) gerada pelo próprio código.
import { entradaDemo, planejar } from "./financas.ts";

export function gerarGrafico(): string {
  const p = planejar(entradaDemo());
  const fatias = [
    { rotulo: "Essenciais", valor: p.totais.essenciais, cor: "#84cc16" },
    { rotulo: "Desejos", valor: p.totais.desejos, cor: "#facc15" },
    { rotulo: "Poupança", valor: p.totais.poupanca, cor: "#2dd4bf" },
    { rotulo: "Sobra", valor: Math.max(0, p.sobra), cor: "#365314" },
  ];
  const W = 880, H = 460;
  const cx = 250, cy = 240, r = 150, circ = 2 * Math.PI * r;
  let acumulado = 0;
  const arcos = fatias.map((f) => {
    const fracao = f.valor / p.renda;
    const arco = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${f.cor}" stroke-width="64" stroke-dasharray="${(fracao * circ).toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-acumulado * circ).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    acumulado += fracao;
    return arco;
  }).join("\n  ");
  const legenda = fatias.map((f, i) => {
    const y = 150 + i * 62;
    const pct = Math.round((f.valor / p.renda) * 1000) / 10;
    return `<rect x="500" y="${y - 20}" width="26" height="26" rx="7" fill="${f.cor}"/>
  <text x="542" y="${y}" font-family="sans-serif" font-size="21" fill="#ecfccb">${f.rotulo}</text>
  <text x="542" y="${y + 26}" font-family="sans-serif" font-size="16" fill="#a3b18a">R$ ${f.valor.toFixed(2)} · ${pct}% da renda</text>`;
  }).join("\n  ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" rx="24" fill="#0a1405"/>
  <text x="48" y="48" font-family="sans-serif" font-size="26" font-weight="bold" fill="#f7fee7">Para onde vai a renda (demo)</text>
  <text x="48" y="74" font-family="sans-serif" font-size="14" fill="#a3b18a">orçamento fictício de R$ ${p.renda.toFixed(2)} · ARA 145 Finanças do Zero</text>
  ${arcos}
  <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="bold" fill="#f7fee7">50/30/20</text>
  <text x="${cx}" y="${cy + 24}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#a3b18a">essenciais/desejos/poupança</text>
  ${legenda}
</svg>
`;
}
