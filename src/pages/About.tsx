import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Eye, Pause, Play, Gem } from "lucide-react";
import { PageHero, CTABand } from "@/components/PageHero";
import { CineImage, Eyebrow, MaskLines, Reveal, EASE } from "@/components/ui";
import { PHOTO, VIDEO, px } from "@/data/media";

const VALUES = [
  { t: "Inovação", d: "Buscar continuamente novas formas de fazer melhor, com tecnologia aplicada ao que gera valor." },
  { t: "Responsabilidade", d: "Cuidar das mercadorias, das pessoas e das informações que nos são confiadas." },
  { t: "Eficiência", d: "Fazer o necessário, do jeito certo, com o mínimo de desperdício de tempo e recursos." },
  { t: "Transparência", d: "Informação clara e acessível em cada etapa da operação." },
  { t: "Excelência operacional", d: "Padrões consistentes, disciplina de execução e melhoria contínua." },
];

const METHOD = [
  { t: "Diagnóstico", d: "Entendemos volumes, perfis de produto, sazonalidade e restrições antes de propor qualquer mudança." },
  { t: "Desenho da operação", d: "Definimos fluxos, layout, endereçamento, indicadores e responsabilidades de cada etapa." },
  { t: "Integração", d: "Conectamos sistemas, equipes e parceiros para que a informação circule sem retrabalho." },
  { t: "Melhoria contínua", d: "Acompanhamos indicadores, revisamos rotinas e ajustamos a operação ao longo do tempo." },
];

export default function About() {
  return (
    <>
      <PageHero
        index="02"
        label="Sobre a Nexora"
        photo={PHOTO.teamForklift}
        lines={["Mais do que logística.", <span key="b" className="text-white/50">Inteligência em cada operação.</span>]}
        text="Conectamos tecnologia, pessoas e processos para tornar as operações logísticas mais eficientes, organizadas e inteligentes."
        scrollTarget="quem-somos"
      />

      {/* Quem somos */}
      <section id="quem-somos" className="bg-canvas py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow index="01">Quem somos</Eyebrow>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <p className="font-display text-[1.75rem] font-medium leading-[1.18] tracking-[-0.025em] text-ink md:text-[2.6rem]">
                A Nexora Logistics atua no desenvolvimento de soluções logísticas integradas, conectando processos de
                recebimento, armazenamento, controle de estoque e distribuição.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-muted">
                  Com foco em inovação e eficiência, nossa estrutura operacional combina planejamento estratégico,
                  tecnologia e gestão de informações para atender às necessidades de operações cada vez mais complexas.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-lg leading-relaxed text-muted">
                  Acreditamos que logística eficiente nasce da combinação entre processos bem desenhados, dados confiáveis e
                  equipes preparadas — e que a tecnologia deve sempre servir às pessoas que fazem a operação acontecer.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
        <div className="container-x mt-20 grid gap-4 md:grid-cols-12">
          <CineImage id={PHOTO.workersBoxes} alt="Profissionais organizando caixas no armazém" className="aspect-[16/10] md:col-span-8" sizes="66vw" />
          <CineImage id={PHOTO.tabletBeanie} alt="Profissional consultando informações em um tablet" className="aspect-[4/5] md:col-span-4 md:aspect-auto" sizes="33vw" />
        </div>
      </section>

      {/* Missão, visão, valores */}
      <section className="border-y border-line bg-surface py-24 md:py-32">
        <div className="container-x">
          <Eyebrow index="02">Propósito</Eyebrow>
          <MaskLines
            className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
            lines={["O que nos move", "e para onde vamos."]}
          />
          <div className="mt-16 grid border-t border-line-strong md:grid-cols-3">
            {[
              { Icon: Compass, t: "Missão", d: "Transformar operações logísticas por meio da eficiência, inovação e inteligência." },
              { Icon: Eye, t: "Visão", d: "Desenvolver soluções que contribuam para o futuro da logística inteligente." },
              { Icon: Gem, t: "Valores", d: "Inovação, responsabilidade, eficiência, transparência e excelência operacional." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.12} className={i > 0 ? "md:border-l md:border-line-strong" : ""}>
                <div className={`h-full border-b border-line-strong py-10 md:border-b-0 md:py-12 ${i === 0 ? "md:pl-0 md:pr-8" : "md:px-8"}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    <Icon className="h-5 w-5 text-muted" strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-10 font-display text-3xl font-medium text-ink">{t}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl font-medium text-ink">Nossos valores, na prática</h3>
              <p className="mt-4 text-muted">Princípios que orientam a forma como planejamos, executamos e nos relacionamos.</p>
            </div>
            <ul className="border-t border-line-strong lg:col-span-8">
              {VALUES.map((v, i) => (
                <Reveal key={v.t} delay={i * 0.06}>
                  <li className="grid gap-2 border-b border-line-strong py-6 sm:grid-cols-12 sm:gap-6">
                    <span className="font-mono text-xs text-muted sm:col-span-1 sm:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-xl font-medium text-ink sm:col-span-4">{v.t}</span>
                    <span className="text-muted sm:col-span-7">{v.d}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MethodSection />
      <VideoBand />
      <CTABand photo={PHOTO.walkingAisle} />
    </>
  );
}

function MethodSection() {
  return (
    <section className="bg-canvas py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow index="03">Como trabalhamos</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
              lines={["Método antes", "de ferramenta."]}
            />
            <CineImage id={PHOTO.teamPlans} alt="Equipe discutindo o planejamento da operação" className="mt-10 aspect-[4/3] w-full" sizes="40vw" />
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {METHOD.map((m, i) => (
            <Reveal key={m.t} delay={0.05}>
              <li className="border-t border-line-strong py-10 last:border-b md:py-14">
                <span className="font-display text-6xl font-light text-ink/15 md:text-7xl">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-medium text-ink md:text-3xl">{m.t}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{m.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function VideoBand() {
  const ref = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1]);
  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  return (
    <section ref={ref} className="bg-canvas pb-10">
      <motion.div style={{ scale }} className="relative mx-auto aspect-[16/9] max-h-[86vh] w-full overflow-hidden bg-navy-950 md:aspect-[21/9]">
        <video ref={vid} className="h-full w-full object-cover opacity-70" src={VIDEO.teamClip} poster={px(PHOTO.teamShelves, 1920)} autoPlay muted loop playsInline preload="metadata" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-navy-950/20" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-8 text-white md:pb-14">
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
            className="max-w-4xl font-display text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl md:text-5xl"
          >
            “Logística eficiente é feita de decisões bem informadas — e de pessoas preparadas para tomá-las.”
          </motion.blockquote>
          <div className="mt-6 flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">Princípio Nexora</p>
            <button type="button" onClick={toggle} className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white">
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pausar" : "Reproduzir"}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
