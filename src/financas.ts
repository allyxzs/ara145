// financas.ts — núcleo do ARA 145 Finanças do Zero.
// Orçamento 50/30/20, reserva de emergência e juros compostos com
// aportes. Conteúdo educacional: organizar o mês e entender os
// números — não é recomendação de investimento.

export const VERSAO = "1.0.0";
export const PORTA_PADRAO = 1450;

export type Balde = "essenciais" | "desejos" | "poupanca";

export interface Despesa {
  nome: string;
  valor: number;
  categoria?: Balde;
}

export interface Entrada {
  renda: number;
  despesas: Despesa[];
  reservaAtual?: number;
  metaReservaMeses?: number;
  aporteMensal?: number;
  taxaAnual?: number; // fração, ex. 0.10 = 10% ao ano (hipótese de estudo)
}

const PALAVRAS: Record<Balde, string[]> = {
  essenciais: ["aluguel", "condominio", "mercado", "supermercado", "conta",
    "luz", "agua", "internet", "transporte", "onibus", "combustivel",
    "saude", "plano de saude", "remedio", "escola", "faculdade", "seguro"],
  desejos: ["restaurante", "delivery", "streaming", "cinema", "viagem",
    "roupa", "jogo", "show", "bar", "presente", "assinatura", "hobby"],
  poupanca: ["poupanca", "reserva", "investimento", "aporte", "previdencia"],
};

function normalizar(texto: string): string {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function classificarDespesa(nome: string): Balde {
  const n = normalizar(nome);
  for (const balde of ["poupanca", "essenciais", "desejos"] as Balde[]) {
    if (PALAVRAS[balde].some((p) => n.includes(p))) return balde;
  }
  return "desejos";
}

function arredondar(v: number): number {
  return Math.round(v * 100) / 100;
}

/** Valor futuro com aportes mensais e taxa anual constante (hipótese). */
export function projetar(inicial: number, aporteMensal: number,
                         taxaAnual: number, meses: number): number {
  if (meses < 0 || !Number.isInteger(meses)) {
    throw new Error("meses precisa ser um inteiro ≥ 0");
  }
  if (taxaAnual <= -1) throw new Error("taxa anual precisa ser maior que -100%");
  const taxaMensal = Math.pow(1 + taxaAnual, 1 / 12) - 1;
  let saldo = inicial;
  for (let i = 0; i < meses; i++) {
    saldo = saldo * (1 + taxaMensal) + aporteMensal;
  }
  return arredondar(saldo);
}

/** Meses para atingir a meta de reserva guardando `aporte` por mês. */
export function mesesParaReserva(atual: number, meta: number,
                                 aporte: number): number | null {
  if (atual >= meta) return 0;
  if (aporte <= 0) return null;
  return Math.ceil((meta - atual) / aporte);
}

export interface Plano {
  renda: number;
  totais: Record<Balde, number>;
  percentuais: Record<Balde, number>;
  metas: Record<Balde, number>;
  desvios: Record<Balde, number>;
  sobra: number;
  despesasClassificadas: (Despesa & { categoria: Balde })[];
  reserva: {
    atual: number;
    metaMeses: number;
    metaValor: number;
    custoMensalEssencial: number;
    mesesParaMeta: number | null;
    aporteConsiderado: number;
  };
  projecao: { em12Meses: number; em60Meses: number; taxaAnual: number };
  leitura: string[];
}

export function planejar(entrada: Entrada): Plano {
  const renda = entrada.renda;
  if (!Number.isFinite(renda) || renda <= 0) {
    throw new Error("renda precisa ser um número maior que zero");
  }
  if (!Array.isArray(entrada.despesas)) {
    throw new Error("despesas precisa ser uma lista");
  }
  const classificadas = entrada.despesas.map((d) => {
    if (!d || typeof d.nome !== "string" || !d.nome.trim()
        || !Number.isFinite(d.valor) || d.valor < 0) {
      throw new Error(`despesa inválida: ${JSON.stringify(d)}`);
    }
    return { nome: d.nome, valor: d.valor,
             categoria: d.categoria ?? classificarDespesa(d.nome) };
  });

  const totais: Record<Balde, number> = { essenciais: 0, desejos: 0, poupanca: 0 };
  for (const d of classificadas) totais[d.categoria] += d.valor;
  const gastoTotal = totais.essenciais + totais.desejos + totais.poupanca;
  const sobra = arredondar(renda - gastoTotal);

  const metas: Record<Balde, number> = {
    essenciais: arredondar(renda * 0.5),
    desejos: arredondar(renda * 0.3),
    poupanca: arredondar(renda * 0.2),
  };
  const percentuais = Object.fromEntries(
    (Object.keys(totais) as Balde[]).map((b) => [
      b, arredondar((totais[b] / renda) * 100),
    ])) as Record<Balde, number>;
  const desvios = Object.fromEntries(
    (Object.keys(totais) as Balde[]).map((b) => [
      b, arredondar(totais[b] - metas[b]),
    ])) as Record<Balde, number>;

  const reservaAtual = entrada.reservaAtual ?? 0;
  const metaMeses = entrada.metaReservaMeses ?? 6;
  const custoEssencial = totais.essenciais;
  const metaValor = arredondar(custoEssencial * metaMeses);
  const aporte = entrada.aporteMensal ?? Math.max(0, sobra) + totais.poupanca;
  const taxaAnual = entrada.taxaAnual ?? 0.10;

  const leitura: string[] = [];
  if (sobra < 0) {
    leitura.push(`O mês fecha no vermelho: faltam R$ ${Math.abs(sobra).toFixed(2)}. ` +
      "Antes de investir, o passo é fechar o mês no azul.");
  } else if (sobra > 0) {
    leitura.push(`Sobram R$ ${sobra.toFixed(2)} sem destino: dê um nome a esse dinheiro ` +
      "(reserva primeiro) antes que ele suma em gastos pequenos.");
  }
  if (percentuais.essenciais > 50) {
    leitura.push(`Essenciais em ${percentuais.essenciais}% da renda (meta 50%): ` +
      "moradia e contas fixas são a alavanca mais pesada aqui.");
  }
  if (percentuais.poupanca + Math.max(0, (sobra / renda) * 100) >= 20) {
    leitura.push("Você já guarda o equivalente à meta de 20% — o próximo passo é a reserva de emergência.");
  }
  const meses = mesesParaReserva(reservaAtual, metaValor, aporte);
  if (meses === null) {
    leitura.push("Sem aporte mensal, a reserva não sai do lugar: comece com qualquer valor fixo.");
  } else if (meses > 0) {
    leitura.push(`Guardando R$ ${aporte.toFixed(2)}/mês, a reserva de ${metaMeses} meses ` +
      `fica pronta em ${meses} meses.`);
  } else {
    leitura.push("Reserva de emergência completa: os próximos aportes podem ter outros objetivos.");
  }

  return {
    renda,
    totais: Object.fromEntries(
      Object.entries(totais).map(([k, v]) => [k, arredondar(v)])) as Record<Balde, number>,
    percentuais,
    metas,
    desvios,
    sobra,
    despesasClassificadas: classificadas,
    reserva: {
      atual: reservaAtual,
      metaMeses,
      metaValor,
      custoMensalEssencial: arredondar(custoEssencial),
      mesesParaMeta: meses,
      aporteConsiderado: arredondar(aporte),
    },
    projecao: {
      em12Meses: projetar(reservaAtual, aporte, taxaAnual, 12),
      em60Meses: projetar(reservaAtual, aporte, taxaAnual, 60),
      taxaAnual,
    },
    leitura,
  };
}

export function entradaDemo(): Entrada {
  return {
    renda: 6000,
    despesas: [
      { nome: "Aluguel", valor: 1600 },
      { nome: "Mercado", valor: 950 },
      { nome: "Conta de luz e internet", valor: 320 },
      { nome: "Transporte", valor: 280 },
      { nome: "Plano de saúde", valor: 350 },
      { nome: "Restaurante e delivery", valor: 620 },
      { nome: "Streaming e assinaturas", valor: 180 },
      { nome: "Viagem (parcela)", valor: 400 },
      { nome: "Reserva de emergência", valor: 600 },
    ],
    reservaAtual: 4200,
    metaReservaMeses: 6,
    taxaAnual: 0.10,
  };
}
