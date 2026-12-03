import { PHOTO } from "./media";

export const NAV = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre a Nexora" },
  { to: "/solucoes", label: "Nossas soluções" },
  { to: "/infraestrutura", label: "Infraestrutura" },
  { to: "/tecnologia", label: "Tecnologia e inovação" },
  { to: "/inteligencia-artificial", label: "Inteligência Artificial" },
  { to: "/contato", label: "Contato" },
] as const;

export type Solution = {
  id: string;
  title: string;
  short: string;
  lead: string;
  why: string;
  points: string[];
  photo: number;
};

export const SOLUTIONS: Solution[] = [
  {
    id: "gestao-de-estoque",
    title: "Gestão e controle de estoque",
    short: "Visibilidade precisa sobre cada item, em cada endereço.",
    lead: "Acompanhamos entradas, saídas, saldos e movimentações internas com registros consistentes e inventários planejados, para que a informação do sistema corresponda ao que existe fisicamente no armazém.",
    why: "Um estoque bem controlado evita rupturas, excessos e capital parado. É a base para que compras, vendas e distribuição tomem decisões com segurança.",
    points: ["Inventários cíclicos e rotativos", "Rastreabilidade por lote e validade", "Indicadores de acuracidade e giro"],
    photo: PHOTO.scanInventory,
  },
  {
    id: "armazenamento",
    title: "Armazenamento estratégico",
    short: "Cada produto no lugar certo, pensado para o próximo movimento.",
    lead: "Planejamos o endereçamento considerando giro, volume, peso, compatibilidade e sazonalidade. Produtos de alta saída ficam mais acessíveis; itens de baixo giro ocupam posições de reserva.",
    why: "O armazenamento define a velocidade de toda a operação. Um layout bem pensado reduz deslocamentos, aproveita melhor o espaço e protege a integridade das mercadorias.",
    points: ["Endereçamento por curva ABC", "Uso racional da verticalização", "Normas de segurança e conservação"],
    photo: PHOTO.stockedShelves,
  },
  {
    id: "recebimento",
    title: "Recebimento e conferência",
    short: "A qualidade da operação começa na doca.",
    lead: "Agendamos as entregas, conferimos quantidades, documentos e condições das embalagens e registramos divergências antes que a mercadoria entre no estoque.",
    why: "Erros que passam pelo recebimento se multiplicam nas etapas seguintes. Uma conferência rigorosa protege o estoque, o faturamento e a relação com fornecedores.",
    points: ["Agendamento de docas", "Conferência física e documental", "Tratativa estruturada de divergências"],
    photo: PHOTO.loaderInside,
  },
  {
    id: "separacao",
    title: "Separação de pedidos",
    short: "Agilidade com precisão, pedido a pedido.",
    lead: "Organizamos ondas e roteiros de separação de acordo com o perfil dos pedidos, com dupla checagem dos itens antes da embalagem e da expedição.",
    why: "A separação concentra grande parte do esforço operacional de um armazém. Fazê-la bem significa entregar o pedido certo, no prazo combinado e com menor custo.",
    points: ["Separação por onda, zona ou lote", "Roteiros otimizados de coleta", "Conferência antes da embalagem"],
    photo: PHOTO.binsWorker,
  },
  {
    id: "distribuicao",
    title: "Distribuição de mercadorias",
    short: "Do armazém ao destino com previsibilidade.",
    lead: "Planejamos cargas, janelas de entrega e roteiros, coordenando a expedição com transportadores parceiros e acompanhando cada etapa até a entrega.",
    why: "A distribuição é o momento em que a logística encontra o cliente final. Previsibilidade e comunicação clara transformam prazos em confiança.",
    points: ["Consolidação e planejamento de cargas", "Roteirização de entregas", "Acompanhamento de status"],
    photo: PHOTO.highwayTruck,
  },
  {
    id: "planejamento-de-demanda",
    title: "Planejamento de demanda",
    short: "Antecipar para não improvisar.",
    lead: "Analisamos históricos, sazonalidades e sinais do mercado para apoiar decisões de reposição, capacidade de armazenagem e dimensionamento de equipes.",
    why: "Sem planejamento, a operação apenas reage. Com ele, é possível preparar espaço, pessoas e estoque antes que a demanda aconteça.",
    points: ["Análise de sazonalidade", "Apoio a políticas de reposição", "Dimensionamento de capacidade"],
    photo: PHOTO.analystScreens,
  },
  {
    id: "inteligencia-operacional",
    title: "Inteligência operacional",
    short: "Dados organizados para decisões melhores.",
    lead: "Consolidamos informações de recebimento, estoque, separação e expedição em indicadores claros, acompanhados por uma central de monitoramento.",
    why: "O que não é medido dificilmente é melhorado. Indicadores confiáveis revelam gargalos, orientam prioridades e sustentam a melhoria contínua.",
    points: ["Painéis de indicadores operacionais", "Monitoramento contínuo de processos", "Análises periódicas de desempenho"],
    photo: PHOTO.controlEngineer,
  },
  {
    id: "otimizacao-de-processos",
    title: "Otimização de processos",
    short: "Melhoria contínua aplicada ao dia a dia.",
    lead: "Mapeamos fluxos, identificamos desperdícios e redesenhamos etapas, combinando boas práticas de gestão com automação onde ela realmente gera valor.",
    why: "Processos eficientes reduzem custos, retrabalho e riscos. Pequenos ajustes, somados, mudam o desempenho de toda a cadeia.",
    points: ["Mapeamento de fluxos ponta a ponta", "Padronização de rotinas", "Automação orientada a resultado"],
    photo: PHOTO.conveyorAuto,
  },
];

export type Space = {
  id: string;
  title: string;
  caption: string;
  text: string;
  photo: number;
};

export const SPACES: Space[] = [
  {
    id: "cd",
    title: "Centro de distribuição",
    caption: "Estrutura ampla, iluminada e setorizada",
    text: "Áreas organizadas por fluxo — da entrada à expedição — com circulação sinalizada para pessoas e equipamentos.",
    photo: PHOTO.heroWarehouse,
  },
  {
    id: "recebimento",
    title: "Área de recebimento",
    caption: "Docas preparadas para descarga segura",
    text: "Recebimento agendado, com espaço dedicado para descarga, triagem inicial e registro de entrada.",
    photo: PHOTO.loaderInside,
  },
  {
    id: "corredores",
    title: "Corredores de armazenamento",
    caption: "Endereçamento claro e circulação fluida",
    text: "Corredores dimensionados para movimentação segura, com identificação visual de ruas, módulos e níveis.",
    photo: PHOTO.walkingAisle,
  },
  {
    id: "prateleiras",
    title: "Prateleiras industriais",
    caption: "Verticalização com segurança",
    text: "Estruturas porta-paletes e estanterias industriais que aproveitam a altura útil do galpão.",
    photo: PHOTO.lowAngleBoxes,
  },
  {
    id: "conferencia",
    title: "Área de conferência",
    caption: "Checagem antes de cada etapa",
    text: "Postos dedicados à verificação de quantidades, documentos e integridade das embalagens.",
    photo: PHOTO.scanItems,
  },
  {
    id: "monitoramento",
    title: "Central de monitoramento",
    caption: "Informação acompanhada continuamente",
    text: "Painéis de indicadores e acompanhamento das operações, apoiando decisões rápidas da liderança.",
    photo: PHOTO.controlModern,
  },
  {
    id: "separacao",
    title: "Área de separação de pedidos",
    caption: "Organização pensada para agilidade",
    text: "Posições de picking identificadas e próximas às áreas de conferência e embalagem.",
    photo: PHOTO.binsRacks,
  },
  {
    id: "expedicao",
    title: "Expedição de mercadorias",
    caption: "Cargas consolidadas e prontas para sair",
    text: "Docas de expedição com organização por rota e conferência final antes do carregamento.",
    photo: PHOTO.dockTrailers,
  },
];
