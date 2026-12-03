import { PHOTO } from "./media";

/** Todos os valores são parâmetros ilustrativos de um cenário simulado. */
export type Stat = {
  label: string;
  value?: number;
  unit?: string;
  decimals?: number;
  text?: string;
};

export type Side = {
  op: string;
  photo: number;
  hero: Stat;
  stats: Stat[];
  kpis: { label: string; value: number }[];
  progress: { label: string; done: string; target: number; speed: number };
  text: string;
  tags: string[];
};

export type ProcessStep = {
  id: string;
  name: string;
  short: string;
  kind: "process";
  manual: Side;
  ai: Side;
};

export type ResultsStep = {
  id: string;
  name: string;
  short: string;
  kind: "results";
};

export type Step = ProcessStep | ResultsStep;

export const STEPS: Step[] = [
  {
    id: "recebimento",
    name: "Recebimento de mercadorias",
    short: "Recebimento",
    kind: "process",
    manual: {
      op: "Conferência manual da carga",
      photo: PHOTO.clipboardUniform,
      hero: { label: "Tempo de execução", value: 45, unit: "min" },
      stats: [
        { label: "Produtos conferidos", value: 100, unit: "un." },
        { label: "Ritmo médio", value: 2.2, decimals: 1, unit: "un./min" },
      ],
      kpis: [
        { label: "Agilidade relativa", value: 27 },
        { label: "Rastreabilidade do registro", value: 55 },
      ],
      progress: { label: "Conferindo item a item", done: "Conferência concluída", target: 100, speed: 0.82 },
      text: "Os funcionários precisam conferir as mercadorias manualmente, verificar documentos e registrar cada produto. Isso pode levar mais tempo e aumentar as chances de erros.",
      tags: ["Planilha impressa", "Registro manual"],
    },
    ai: {
      op: "Conferência assistida por IA",
      photo: PHOTO.scanTablet,
      hero: { label: "Tempo de execução", value: 12, unit: "min" },
      stats: [
        { label: "Produtos conferidos", value: 100, unit: "un." },
        { label: "Ritmo médio", value: 8.3, decimals: 1, unit: "un./min" },
      ],
      kpis: [
        { label: "Agilidade relativa", value: 100 },
        { label: "Rastreabilidade do registro", value: 92 },
      ],
      progress: { label: "Leitura e validação automática", done: "Conferência concluída", target: 100, speed: 0.22 },
      text: "Com tecnologias de reconhecimento e análise inteligente, a conferência pode ser agilizada, identificando possíveis divergências automaticamente.",
      tags: ["NF validada", "Volumes 100/100", "Divergências: 0"],
    },
  },
  {
    id: "estoque",
    name: "Controle de estoque",
    short: "Estoque",
    kind: "process",
    manual: {
      op: "Contagem e atualização manual",
      photo: PHOTO.clipboardShelves,
      hero: { label: "Tempo de execução", value: 120, unit: "min" },
      stats: [
        { label: "Precisão simulada", value: 85, unit: "%" },
        { label: "Margem de divergência", value: 15, unit: "%" },
      ],
      kpis: [
        { label: "Precisão do estoque", value: 85 },
        { label: "Agilidade relativa", value: 17 },
      ],
      progress: { label: "Contando posições", done: "Contagem concluída", target: 100, speed: 0.82 },
      text: "A equipe precisa contar os produtos e atualizar os registros. Algumas diferenças podem passar despercebidas.",
      tags: ["Contagem física", "Atualização posterior"],
    },
    ai: {
      op: "Acompanhamento inteligente do estoque",
      photo: PHOTO.tabletBeanie,
      hero: { label: "Tempo de execução", value: 20, unit: "min" },
      stats: [
        { label: "Precisão simulada", value: 98, unit: "%" },
        { label: "Margem de divergência", value: 2, unit: "%" },
      ],
      kpis: [
        { label: "Precisão do estoque", value: 98 },
        { label: "Agilidade relativa", value: 100 },
      ],
      progress: { label: "Cruzando registros", done: "Inconsistências sinalizadas", target: 100, speed: 0.2 },
      text: "O sistema acompanha as informações do estoque, identifica inconsistências e alerta a equipe sobre possíveis problemas.",
      tags: ["Saldo conferido", "2 alertas enviados", "Acuracidade 98%"],
    },
  },
  {
    id: "armazenamento",
    name: "Armazenamento",
    short: "Armazenamento",
    kind: "process",
    manual: {
      op: "Endereçamento por decisão manual",
      photo: PHOTO.metalShelves,
      hero: { label: "Aproveitamento do espaço", value: 65, unit: "%" },
      stats: [
        { label: "Tempo de localização", value: 15, unit: "min" },
        { label: "Espaço ocioso", value: 35, unit: "%" },
      ],
      kpis: [
        { label: "Aproveitamento do espaço", value: 65 },
        { label: "Agilidade de localização", value: 27 },
      ],
      progress: { label: "Ocupação útil das posições", done: "65% do espaço aproveitado", target: 65, speed: 0.7 },
      text: "Os produtos são organizados de acordo com decisões manuais, o que pode dificultar sua localização e gerar movimentações desnecessárias.",
      tags: ["Posição livre", "Sem critério de giro"],
    },
    ai: {
      op: "Endereçamento sugerido por IA",
      photo: PHOTO.stockedShelves,
      hero: { label: "Aproveitamento do espaço", value: 90, unit: "%" },
      stats: [
        { label: "Tempo de localização", value: 4, unit: "min" },
        { label: "Espaço ocioso", value: 10, unit: "%" },
      ],
      kpis: [
        { label: "Aproveitamento do espaço", value: 90 },
        { label: "Agilidade de localização", value: 100 },
      ],
      progress: { label: "Ocupação útil das posições", done: "90% do espaço aproveitado", target: 90, speed: 0.7 },
      text: "A inteligência analisa o espaço disponível e a movimentação dos produtos, sugerindo locais de armazenamento mais eficientes.",
      tags: ["Rua 04 · Nível 2", "Giro alto · curva A", "Rota curta"],
    },
  },
  {
    id: "demanda",
    name: "Previsão de demanda",
    short: "Demanda",
    kind: "process",
    manual: {
      op: "Planejamento por análise manual",
      photo: PHOTO.shipmentsDocs,
      hero: { label: "Base do planejamento", text: "Registros históricos e análises manuais" },
      stats: [
        { label: "Revisão do plano", text: "Periódica" },
        { label: "Fontes analisadas", text: "Histórico de vendas" },
      ],
      kpis: [
        { label: "Capacidade de planejamento", value: 50 },
        { label: "Reação a mudanças", value: 40 },
      ],
      progress: { label: "Capacidade de antecipação", done: "Índice simulado: 50/100", target: 50, speed: 0.7 },
      text: "A equipe precisa analisar as vendas anteriores para decidir quando comprar mais produtos. Mudanças inesperadas podem dificultar o planejamento.",
      tags: ["Relatório mensal", "Planilhas"],
    },
    ai: {
      op: "Previsão orientada por dados",
      photo: PHOTO.analystScreens,
      hero: { label: "Base do planejamento", text: "Padrões, tendências e análise de dados" },
      stats: [
        { label: "Revisão do plano", text: "Contínua" },
        { label: "Fontes analisadas", text: "Vendas, sazonalidade e tendências" },
      ],
      kpis: [
        { label: "Capacidade de planejamento", value: 87 },
        { label: "Reação a mudanças", value: 82 },
      ],
      progress: { label: "Capacidade de antecipação", done: "Índice simulado: 87/100", target: 87, speed: 0.7 },
      text: "A inteligência identifica tendências de consumo e ajuda a prever quais produtos poderão apresentar maior demanda.",
      tags: ["Tendência de alta · SKU 2207", "Sazonalidade detectada", "Reposição sugerida"],
    },
  },
  {
    id: "separacao",
    name: "Separação de pedidos",
    short: "Separação",
    kind: "process",
    manual: {
      op: "Separação com trajeto livre",
      photo: PHOTO.pullingBox,
      hero: { label: "Tempo de separação", value: 35, unit: "min" },
      stats: [
        { label: "Roteiro", text: "Definido pelo operador" },
        { label: "Ritmo relativo", value: 1, decimals: 1, unit: "×" },
      ],
      kpis: [
        { label: "Agilidade relativa", value: 29 },
        { label: "Produtividade", value: 55 },
      ],
      progress: { label: "Percorrendo o armazém", done: "Pedido separado", target: 100, speed: 0.82 },
      text: "Os funcionários percorrem o armazém procurando os produtos necessários para cada pedido.",
      tags: ["Busca visual", "Idas e vindas"],
    },
    ai: {
      op: "Separação com rota otimizada",
      photo: PHOTO.conveyorAuto,
      hero: { label: "Tempo de separação", value: 10, unit: "min" },
      stats: [
        { label: "Roteiro", text: "Sugerido pelo sistema" },
        { label: "Ritmo relativo", value: 3.5, decimals: 1, unit: "×" },
      ],
      kpis: [
        { label: "Agilidade relativa", value: 100 },
        { label: "Produtividade", value: 88 },
      ],
      progress: { label: "Seguindo a sequência sugerida", done: "Pedido separado", target: 100, speed: 0.24 },
      text: "O sistema sugere trajetos mais eficientes e ajuda a organizar a sequência de separação dos produtos.",
      tags: ["Sequência 1 → 7", "Trajeto reduzido", "Pedido 0412"],
    },
  },
  {
    id: "problemas",
    name: "Identificação de problemas",
    short: "Problemas",
    kind: "process",
    manual: {
      op: "Verificação por conferências periódicas",
      photo: PHOTO.clipboardClose,
      hero: { label: "Forma de identificação", text: "Dependente de conferências periódicas" },
      stats: [
        { label: "Monitoramento", text: "Periódico" },
        { label: "Momento do alerta", text: "Após a divergência" },
      ],
      kpis: [
        { label: "Antecipação de riscos", value: 30 },
        { label: "Frequência de verificação", value: 35 },
      ],
      progress: { label: "Visibilidade dos riscos", done: "Índice simulado: 35/100", target: 35, speed: 0.7 },
      text: "Muitas vezes, a equipe só percebe um problema quando um produto está faltando ou quando ocorre uma divergência.",
      tags: ["Checklist", "Próxima conferência"],
    },
    ai: {
      op: "Monitoramento automatizado",
      photo: PHOTO.controlRoom,
      hero: { label: "Forma de identificação", text: "Monitoramento automatizado dos dados" },
      stats: [
        { label: "Monitoramento", text: "Contínuo" },
        { label: "Momento do alerta", text: "Antes do impacto" },
      ],
      kpis: [
        { label: "Antecipação de riscos", value: 85 },
        { label: "Frequência de verificação", value: 100 },
      ],
      progress: { label: "Visibilidade dos riscos", done: "Índice simulado: 95/100", target: 95, speed: 0.7 },
      text: "O sistema analisa as informações continuamente e alerta a equipe sobre riscos e possíveis inconsistências.",
      tags: ["Alerta: estoque mínimo", "Risco de ruptura · SKU 1180", "Equipe notificada"],
    },
  },
  { id: "resultados", name: "Resultados operacionais", short: "Resultados", kind: "results" },
];

export const RESULTS = [
  { metric: "Tempo operacional", manual: 38, ai: 86, detail: "215 min → 46 min" },
  { metric: "Precisão do estoque", manual: 85, ai: 98, detail: "85% → 98%" },
  { metric: "Organização do armazenamento", manual: 62, ai: 91, detail: "índice 62 → 91" },
  { metric: "Produtividade", manual: 55, ai: 88, detail: "índice 55 → 88" },
  { metric: "Aproveitamento do espaço", manual: 65, ai: 90, detail: "65% → 90%" },
  { metric: "Capacidade de planejamento", manual: 50, ai: 87, detail: "índice 50 → 87" },
];
