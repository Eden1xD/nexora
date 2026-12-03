import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, BrainCircuit, Database, Radar, ScanBarcode, Workflow, Users } from "lucide-react";
import { PageHero, CTABand } from "@/components/PageHero";
import { ButtonLink, CineImage, Eyebrow, Img, MaskLines, Reveal, TextLink, EASE } from "@/components/ui";
import { PHOTO, VIDEO } from "@/data/media";
import { cn } from "@/utils/cn";

const PILLARS = [
  { Icon: Database, t: "Gestão de armazém (WMS)", d: "Sistema que organiza endereços, movimentações, saldos e tarefas, garantindo uma única fonte de informação para a operação." },
  { Icon: ScanBarcode, t: "Rastreabilidade", d: "Leitura de códigos de barras e etiquetas em cada movimentação, permitindo saber onde cada item está e por onde passou." },
  { Icon: Activity, t: "Monitoramento contínuo", d: "Indicadores operacionais acompanhados pela central, com alertas para desvios de prazo, capacidade e estoque." },
  { Icon: Radar, t: "Análise de dados", d: "Históricos e tendências transformados em informação útil para planejar compras, espaço e equipes." },
  { Icon: Workflow, t: "Automação de processos", d: "Rotinas repetitivas automatizadas para liberar as equipes para atividades de maior valor." },
  { Icon: BrainCircuit, t: "Inteligência Artificial aplicada", d: "Modelos que apoiam previsões, sugerem endereçamentos e rotas e identificam inconsistências — sempre com supervisão humana." },
];

const JOURNEY = [
  { t: "Diagnóstico", k: "Fase 01", d: "Mapeamento de processos, sistemas existentes, qualidade dos dados e principais gargalos da operação.", items: ["Levantamento de fluxos", "Avaliação da base de dados", "Definição de indicadores"] },
  { t: "Integração", k: "Fase 02", d: "Conexão entre sistemas e etapas para que a informação flua do recebimento à expedição sem retrabalho.", items: ["Padronização de cadastros", "Integração entre sistemas", "Rastreabilidade ponta a ponta"] },
  { t: "Automação", k: "Fase 03", d: "Automatização de rotinas repetitivas e uso de leitura automática para reduzir registros manuais.", items: ["Leitura automática", "Regras de endereçamento", "Alertas operacionais"] },
  { t: "Inteligência", k: "Fase 04", d: "Aplicação de modelos de IA para previsão, otimização e monitoramento, com equipes capacitadas para interpretar e decidir.", items: ["Previsão de demanda", "Rotas de separação otimizadas", "Detecção de inconsistências"] },
];

export default function Technology() {
  return (
    <>
      <PageHero
        index="05"
        label="Tecnologia e inovação"
        photo={PHOTO.serverEngineer}
        video={VIDEO.techHero}
        tall
        lines={["Tecnologia que organiza,", <span key="b" className="text-white/50">conecta e antecipa.</span>]}
        text="Sistemas, dados e automação trabalhando juntos para dar visibilidade, precisão e agilidade a cada etapa da cadeia logística."
        scrollTarget="plataforma"
      >
        <ButtonLink to="/inteligencia-artificial">Ver a aplicação da IA</ButtonLink>
        <ButtonLink to="/solucoes" variant="light">
          Nossas soluções
        </ButtonLink>
      </PageHero>

      <PlatformDiagram />

      <section id="pilares" className="scroll-mt-20 bg-canvas py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow index="02">Pilares tecnológicos</Eyebrow>
              <MaskLines
                className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
                lines={["Seis capacidades,", "uma operação conectada."]}
              />
            </div>
            <Reveal className="lg:col-span-5" delay={0.1}>
              <p className="text-lg leading-relaxed text-muted">
                A tecnologia só gera resultado quando está a serviço de processos bem definidos. Por isso, cada capacidade é
                implantada de forma gradual e integrada.
              </p>
            </Reveal>
          </div>
          <div className="mt-16 grid border-t border-line-strong md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} className="h-full">
                <div
                  className={cn(
                    "group h-full border-b border-line-strong py-10 md:pr-8",
                    i % 2 === 1 ? "md:border-l md:pl-8" : "md:border-l-0 md:pl-0",
                    i % 3 !== 0 ? "lg:border-l lg:pl-8" : "lg:border-l-0 lg:pl-0"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-accent transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
                    <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-medium text-ink">{t}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Journey />

      <section className="bg-canvas py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <CineImage id={PHOTO.controlTeam} alt="Equipe acompanhando painéis na central de monitoramento" className="aspect-[4/3] lg:col-span-6" sizes="50vw" />
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow index="04">Pessoas no centro</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
              lines={["A tecnologia apoia.", "As pessoas decidem."]}
            />
            <Reveal delay={0.1}>
              <p className="mt-7 text-lg leading-relaxed text-muted">
                Sistemas e algoritmos ampliam a capacidade de análise das equipes, mas a responsabilidade pelas decisões
                continua sendo humana. Por isso investimos em capacitação, procedimentos claros e supervisão em todas as
                etapas.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm text-ink-soft">
                <Users className="h-5 w-5 text-accent" strokeWidth={1.5} />
                Capacitação contínua e supervisão humana em cada etapa.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 opacity-40">
          <Img id={PHOTO.conveyorAuto} alt="" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/40" />
        <div className="container-x relative py-24 md:py-36">
          <Eyebrow className="text-signal-300">Experiência especial</Eyebrow>
          <MaskLines
            className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] md:text-7xl"
            lines={["Uma nova era", <span key="x" className="text-white/45">para a logística.</span>]}
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg text-white/70">
              Veja, lado a lado, uma operação tradicional e uma operação apoiada por Inteligência Artificial — etapa por
              etapa, em uma apresentação automática.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ButtonLink to="/inteligencia-artificial">Abrir a apresentação</ButtonLink>
              <TextLink to="/contato" className="text-white">
                Falar com um especialista
              </TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand photo={PHOTO.serverLaptop} />
    </>
  );
}

/* ------------------------------------------------------------------ */

function PlatformDiagram() {
  const left = ["Recebimento", "Armazenagem", "Estoque"];
  const right = ["Separação", "Expedição", "Indicadores"];
  const ys = [70, 180, 290];
  return (
    <section id="plataforma" className="scroll-mt-20 relative overflow-hidden bg-navy-950 py-24 text-white md:py-32">
      <div className="blueprint absolute inset-0" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Eyebrow index="01" className="text-white/50">
            Plataforma conectada
          </Eyebrow>
          <MaskLines
            className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-5xl"
            lines={["Uma única fonte", <span key="x" className="text-white/45">de informação.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-7 text-lg leading-relaxed text-white/65">
              Todas as etapas registram e consultam os mesmos dados. O que é conferido no recebimento já aparece no estoque;
              o que é separado já atualiza a expedição e os indicadores.
            </p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7" delay={0.15}>
          <svg viewBox="0 0 640 360" className="h-auto w-full" role="img" aria-label="Diagrama: etapas da operação conectadas à plataforma Nexora">
            <defs>
              <radialGradient id="hub" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#17bfae" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#17bfae" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="320" cy="180" r="120" fill="url(#hub)" />
            {ys.map((y, i) => (
              <g key={`l${i}`}>
                <path id={`pl${i}`} d={`M150 ${y} C 230 ${y}, 240 180, 270 180`} fill="none" stroke="rgba(255,255,255,0.18)" />
                <path d={`M150 ${y} C 230 ${y}, 240 180, 270 180`} fill="none" stroke="#3fd6c4" strokeWidth="1.2" strokeDasharray="4 16" className="animate-dash" />
                <circle r="3" fill="#7ee8db">
                  <animateMotion dur={`${2.4 + i * 0.4}s`} repeatCount="indefinite">
                    <mpath href={`#pl${i}`} />
                  </animateMotion>
                </circle>
                <path id={`pr${i}`} d={`M370 180 C 400 180, 410 ${y}, 490 ${y}`} fill="none" stroke="rgba(255,255,255,0.18)" />
                <path d={`M370 180 C 400 180, 410 ${y}, 490 ${y}`} fill="none" stroke="#3fd6c4" strokeWidth="1.2" strokeDasharray="4 16" className="animate-dash" />
                <circle r="3" fill="#7ee8db">
                  <animateMotion dur={`${2.6 + i * 0.3}s`} repeatCount="indefinite">
                    <mpath href={`#pr${i}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}
            {left.map((t, i) => (
              <g key={t}>
                <rect x="10" y={ys[i] - 22} width="140" height="44" rx="3" fill="#0d1f3b" stroke="rgba(255,255,255,0.16)" />
                <text x="80" y={ys[i] + 5} textAnchor="middle" fill="#e9eef5" fontSize="13" fontFamily="Inter, sans-serif">{t}</text>
              </g>
            ))}
            {right.map((t, i) => (
              <g key={t}>
                <rect x="490" y={ys[i] - 22} width="140" height="44" rx="3" fill="#0d1f3b" stroke="rgba(255,255,255,0.16)" />
                <text x="560" y={ys[i] + 5} textAnchor="middle" fill="#e9eef5" fontSize="13" fontFamily="Inter, sans-serif">{t}</text>
              </g>
            ))}
            <circle cx="320" cy="180" r="50" fill="#071226" stroke="#17bfae" strokeWidth="1.5" />
            <circle cx="320" cy="180" r="62" fill="none" stroke="rgba(63,214,196,0.3)" strokeDasharray="2 6">
              <animateTransform attributeName="transform" type="rotate" from="0 320 180" to="360 320 180" dur="24s" repeatCount="indefinite" />
            </circle>
            <path d="M306 194V166L334 194V166" stroke="#e9eef5" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
            <circle cx="306" cy="194" r="3" fill="#e9eef5" />
            <circle cx="334" cy="166" r="3" fill="#17bfae" />
            <text x="320" y="262" textAnchor="middle" fill="#7ee8db" fontSize="11" letterSpacing="2.5" fontFamily="IBM Plex Mono, monospace">PLATAFORMA NEXORA</text>
          </svg>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Journey() {
  const [active, setActive] = useState(0);
  const phase = JOURNEY[active];
  return (
    <section id="jornada" className="scroll-mt-20 border-y border-line bg-surface py-24 md:py-32">
      <div className="container-x">
        <Eyebrow index="03">Jornada de transformação</Eyebrow>
        <MaskLines
          className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
          lines={["Evolução gradual,", "com base sólida."]}
        />

        <div role="tablist" aria-label="Fases da jornada" className="relative mt-16 grid grid-cols-2 gap-px border-t border-line-strong md:grid-cols-4">
          <motion.div
            className="absolute -top-px left-0 hidden h-[2px] bg-accent md:block"
            animate={{ left: `${active * 25}%`, width: "25%" }}
            transition={{ duration: 0.6, ease: EASE }}
          />
          {JOURNEY.map((j, i) => (
            <button
              key={j.t}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn(
                "py-6 pr-4 text-left transition-colors duration-300",
                active === i ? "text-ink" : "text-muted hover:text-ink",
                active === i && "border-t-2 border-accent md:border-t-0"
              )}
            >
              <span className="block font-mono text-[11px] tracking-[0.16em]">{j.k.toUpperCase()}</span>
              <span className="mt-2 block font-display text-xl font-medium md:text-2xl">{j.t}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-10 grid gap-10 md:grid-cols-12"
          >
            <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-ink md:col-span-7 md:text-3xl">{phase.d}</p>
            <ul className="md:col-span-4 md:col-start-9">
              {phase.items.map((it, i) => (
                <li key={it} className="flex items-center gap-4 border-b border-line-strong py-4 text-ink-soft">
                  <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
