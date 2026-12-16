// pagina.ts — página do ARA 145: verde escuro, vidro, neon lima,
// rosca de orçamento como herói e números grandes.
export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 145 · Finanças do Zero</title>
<style>
  * { box-sizing: border-box; margin: 0; }
  body { font-family: system-ui, sans-serif; color: #f7fee7; min-height: 100vh;
    padding: 28px clamp(16px, 4vw, 48px) 48px;
    background: radial-gradient(900px 500px at 85% -10%, #2a4d0e 0%, transparent 60%),
                radial-gradient(700px 500px at -10% 110%, #173006 0%, transparent 55%),
                #070f03; }
  header { display: flex; flex-wrap: wrap; gap: 14px; align-items: center;
    justify-content: space-between; margin-bottom: 20px; }
  .marca { display: flex; gap: 14px; align-items: center; }
  .num { font-size: 42px; font-weight: 800; color: #a3e635;
    text-shadow: 0 0 26px rgba(163,230,53,.6); }
  h1 { font-size: 26px; }
  .sub { color: #b7c99a; font-size: 14px; }
  .pilulas { display: flex; gap: 8px; flex-wrap: wrap; }
  .pilula { border: 1px solid rgba(163,230,53,.45); background: rgba(23,48,6,.6);
    color: #ecfccb; padding: 8px 16px; border-radius: 999px; cursor: pointer; font-size: 13px; }
  .pilula:hover { box-shadow: 0 0 16px rgba(163,230,53,.5); }
  .grade { display: grid; grid-template-columns: 1fr 1.2fr; gap: 20px; }
  @media (max-width: 940px) { .grade { grid-template-columns: 1fr; } }
  .vidro { background: linear-gradient(160deg, rgba(42,77,14,.5), rgba(10,24,4,.7));
    border: 1px solid rgba(163,230,53,.28); border-radius: 24px; padding: 24px;
    backdrop-filter: blur(14px); box-shadow: 0 18px 40px rgba(0,0,0,.4); }
  .vidro h2 { font-size: 15px; letter-spacing: 2px; text-transform: uppercase;
    color: #bef264; margin-bottom: 14px; }
  .rosca-wrap { display: flex; flex-direction: column; align-items: center; }
  svg.rosca { width: min(340px, 80vw); height: auto; }
  .legenda { width: 100%; margin-top: 18px; display: grid; gap: 10px; }
  .legenda div { display: flex; justify-content: space-between; font-size: 15px; }
  .legenda .ponto { display: inline-block; width: 13px; height: 13px;
    border-radius: 4px; margin-right: 9px; }
  .legenda b { font-size: 19px; }
  label { display: block; font-size: 13.5px; color: #cbd9ae; margin: 18px 0 6px; }
  label b { color: #fff; float: right; font-size: 16px; }
  input[type=range] { width: 100%; accent-color: #a3e635; }
  .numeros { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 22px; }
  .numero { background: rgba(7,15,3,.55); border: 1px solid rgba(163,230,53,.2);
    border-radius: 16px; padding: 16px; }
  .numero b { font-size: 34px; display: block; color: #fff; }
  .numero.destaque b { color: #a3e635; text-shadow: 0 0 18px rgba(163,230,53,.45); }
  .numero span { font-size: 12.5px; color: #b7c99a; }
  .barra-reserva { height: 14px; border-radius: 99px; background: rgba(255,255,255,.1);
    overflow: hidden; margin: 12px 0 6px; }
  .barra-reserva i { display: block; height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, #65a30d, #a3e635);
    box-shadow: 0 0 16px rgba(163,230,53,.6); transition: width .3s; }
  .leitura { margin-top: 18px; line-height: 1.65; color: #e7f5cf; font-size: 15px;
    border-top: 1px dashed rgba(163,230,53,.3); padding-top: 16px; }
  .leitura li { margin-left: 18px; margin-bottom: 6px; }
  footer { margin-top: 28px; color: #7d9161; font-size: 13px; line-height: 1.6; }
</style>
</head>
<body>
<header>
  <div class="marca"><div class="num">145</div>
    <div><h1>Finanças do Zero</h1>
    <div class="sub">Orçamento, reserva e primeiros investimentos — sem jargão</div></div>
  </div>
  <nav class="pilulas">
    <button class="pilula" data-cenario="demo">orçamento da demo</button>
    <button class="pilula" data-cenario="meta">meta 50/30/20</button>
    <button class="pilula" data-cenario="aperto">mês apertado</button>
  </nav>
</header>

<div class="grade">
  <section class="vidro rosca-wrap">
    <h2 style="align-self:flex-start">Para onde vai a renda</h2>
    <svg class="rosca" viewBox="0 0 360 360" role="img" aria-label="Rosca do orçamento">
      <circle id="arco-essenciais" cx="180" cy="180" r="140" fill="none" stroke="#84cc16" stroke-width="56"/>
      <circle id="arco-desejos" cx="180" cy="180" r="140" fill="none" stroke="#facc15" stroke-width="56"/>
      <circle id="arco-poupanca" cx="180" cy="180" r="140" fill="none" stroke="#2dd4bf" stroke-width="56"/>
      <circle id="arco-sobra" cx="180" cy="180" r="140" fill="none" stroke="#365314" stroke-width="56"/>
      <text x="180" y="172" text-anchor="middle" fill="#f7fee7" font-size="34" font-weight="bold">50/30/20</text>
      <text x="180" y="202" text-anchor="middle" fill="#b7c99a" font-size="14">essenciais · desejos · poupança</text>
    </svg>
    <div class="legenda" id="legenda"></div>
  </section>

  <section class="vidro">
    <h2>Monte seu orçamento</h2>
    <label>Renda mensal <b id="rot-renda"></b></label>
    <input type="range" id="in-renda" min="1500" max="20000" step="100" value="6000">
    <label>Essenciais (moradia, mercado, contas) <b id="rot-essenciais"></b></label>
    <input type="range" id="in-essenciais" min="0" max="12000" step="50" value="3500">
    <label>Desejos (lazer, delivery, assinaturas) <b id="rot-desejos"></b></label>
    <input type="range" id="in-desejos" min="0" max="8000" step="50" value="1200">
    <label>Poupança e reserva <b id="rot-poupanca"></b></label>
    <input type="range" id="in-poupanca" min="0" max="8000" step="50" value="600">
    <label>Reserva já guardada <b id="rot-reserva"></b></label>
    <input type="range" id="in-reserva" min="0" max="60000" step="100" value="4200">
    <label>Meta da reserva <b id="rot-meses"></b></label>
    <input type="range" id="in-meses" min="3" max="12" step="1" value="6">

    <div class="numeros">
      <div class="numero destaque"><b id="n-sobra">—</b><span>sobra sem destino no mês</span></div>
      <div class="numero destaque"><b id="n-meses-reserva">—</b><span>para completar a reserva</span></div>
    </div>
    <div class="barra-reserva"><i id="barra-reserva" style="width:0%"></i></div>
    <div class="sub" id="texto-reserva"></div>
    <ul class="leitura" id="leitura"></ul>
  </section>
</div>

<footer>ARA 145 · roda só em 127.0.0.1:1450 · <b>conteúdo educacional</b>: organizar o orçamento e entender juros compostos. Não é recomendação de investimento; projeções usam uma taxa hipotética, sem garantia de retorno.</footer>

<script>
const $ = (id) => document.getElementById(id);
const brl = (v) => "R$ " + v.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
const CIRC = 2 * Math.PI * 140;

function arco(id, fracao, inicio) {
  const el = $(id);
  el.setAttribute("stroke-dasharray", (fracao * CIRC) + " " + CIRC);
  el.setAttribute("stroke-dashoffset", -inicio * CIRC);
  el.setAttribute("transform", "rotate(-90 180 180)");
}

async function planejar() {
  const renda = Number($("in-renda").value);
  const essenciais = Number($("in-essenciais").value);
  const desejos = Number($("in-desejos").value);
  const poupanca = Number($("in-poupanca").value);
  const reserva = Number($("in-reserva").value);
  const meses = Number($("in-meses").value);
  $("rot-renda").textContent = brl(renda);
  $("rot-essenciais").textContent = brl(essenciais);
  $("rot-desejos").textContent = brl(desejos);
  $("rot-poupanca").textContent = brl(poupanca);
  $("rot-reserva").textContent = brl(reserva);
  $("rot-meses").textContent = meses + " meses de essenciais";

  const r = await fetch("/api/planejar", { method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ renda,
      despesas: [
        { nome: "Essenciais", valor: essenciais, categoria: "essenciais" },
        { nome: "Desejos", valor: desejos, categoria: "desejos" },
        { nome: "Poupança", valor: poupanca, categoria: "poupanca" },
      ],
      reservaAtual: reserva, metaReservaMeses: meses }) });
  const d = await r.json();
  if (d.erro) { $("leitura").innerHTML = "<li>" + d.erro + "</li>"; return; }

  const fatias = [
    ["arco-essenciais", "Essenciais", d.totais.essenciais, "#84cc16"],
    ["arco-desejos", "Desejos", d.totais.desejos, "#facc15"],
    ["arco-poupanca", "Poupança", d.totais.poupanca, "#2dd4bf"],
    ["arco-sobra", "Sobra", Math.max(0, d.sobra), "#365314"],
  ];
  let inicio = 0;
  for (const [id, , valor] of fatias) {
    arco(id, Math.min(1, valor / renda), inicio);
    inicio += valor / renda;
  }
  $("legenda").innerHTML = fatias.map(([, rotulo, valor, cor]) =>
    '<div><span><span class="ponto" style="background:' + cor + '"></span>' +
    rotulo + "</span><b>" + brl(valor) + " · " +
    Math.round(valor / renda * 100) + "%</b></div>").join("");

  $("n-sobra").textContent = brl(d.sobra);
  $("n-sobra").style.color = d.sobra < 0 ? "#f87171" : "";
  $("n-meses-reserva").textContent = d.reserva.mesesParaMeta === null
    ? "sem aporte" : d.reserva.mesesParaMeta + " meses";
  const pct = d.reserva.metaValor > 0
    ? Math.min(100, d.reserva.atual / d.reserva.metaValor * 100) : 100;
  $("barra-reserva").style.width = pct + "%";
  $("texto-reserva").textContent = "Reserva: " + brl(d.reserva.atual) + " de " +
    brl(d.reserva.metaValor) + " (" + Math.round(pct) + "%) · projeção educacional " +
    "em 60 meses: " + brl(d.projecao.em60Meses);
  $("leitura").innerHTML = d.leitura.map(l => "<li>" + l + "</li>").join("");
}

const cenarios = {
  demo: [6000, 3500, 1200, 600, 4200, 6],
  meta: [6000, 3000, 1800, 1200, 4200, 6],
  aperto: [3500, 2600, 900, 0, 300, 6],
};
document.querySelectorAll("[data-cenario]").forEach(b => b.onclick = () => {
  const [renda, ess, des, pou, res, meses] = cenarios[b.dataset.cenario];
  $("in-renda").value = renda; $("in-essenciais").value = ess;
  $("in-desejos").value = des; $("in-poupanca").value = pou;
  $("in-reserva").value = res; $("in-meses").value = meses;
  planejar();
});
["in-renda", "in-essenciais", "in-desejos", "in-poupanca", "in-reserva", "in-meses"]
  .forEach(id => $(id).oninput = planejar);
planejar();
</script>
</body>
</html>
`;
}
