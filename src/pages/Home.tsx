import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  PackageCheck,
  Pause,
  Play,
  ScanLine,
  Truck,
  Warehouse,
} from "lucide-react";
import { ButtonLink, CineImage, Eyebrow, Img, MaskLines, Reveal, TextLink, EASE } from "@/components/ui";
import { CTABand } from "@/components/PageHero";
import { SOLUTIONS, SPACES } from "@/data/content";
import { PHOTO, VIDEO, px } from "@/data/media";
import { cn } from "@/utils/cn";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Manifesto />
      <AboutPreview />
      <SolutionsIndex />
      <FlowSection />
      <InfraRail />
      <AITeaser />
      <CTABand photo={PHOTO.dockTrailers} />
    </>
  );
}

/* ------------------------------------------------------------------ */

function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const rail = [
    { n: "01", label: "Recebimento e conferência", id: "recebimento", Icon: ScanLine },
    { n: "02", label: "Armazenamento estratégico", id: "armazenamento", Icon: Warehouse },
    { n: "03", label: "Gestão e controle de estoque", id: "gestao-de-estoque", Icon: Boxes },
    { n: "04", label: "Distribuição de mercadorias", id: "distribuicao", Icon: Truck },
  ];

  const toggle = () => {
    const v = videoRef.current;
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
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] overflow-hidden bg-navy-950 text-white">
      <motion.div className="absolute inset-0 -z-10" style={{ y, scale }}>
        <motion.video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={VIDEO.homeHero}
          poster={px(PHOTO.heroWarehouse, 1920)}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(4,11,24,0.94)_0%,rgba(4,11,24,0.72)_42%,rgba(4,11,24,0.2)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-x relative flex w-full flex-col pb-8 pt-32 md:pt-40">
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.4 }}
          className="eyebrow flex items-center gap-3 text-white/60"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-signal-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-400" />
          </span>
          Logística integrada · Armazenagem · Estoque · Distribuição
        </motion.p>

        <div className="mt-auto pt-16">
          <MaskLines
            as="h1"
            immediate
            delay={0.5}
            className="max-w-[11.5em] font-display text-[2.7rem] font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[5.4rem] xl:text-[6.3rem]"
            lines={[
              "Movemos o presente.",
              <span key="b" className="text-white/45">Construímos a logística do futuro.</span>,
            ]}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.05 }}
            className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end"
          >
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-white/75 md:text-lg lg:col-span-6">
              A Nexora Logistics integra tecnologia, estratégia e eficiência operacional para transformar a maneira como
              mercadorias são armazenadas, gerenciadas e distribuídas.
            </p>
            <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
              <ButtonLink to="/solucoes">Conheça nossas soluções</ButtonLink>
              <ButtonLink to="/tecnologia" variant="light">
                Descubra nossa tecnologia
              </ButtonLink>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mt-14 grid grid-cols-2 border-t border-white/15 md:grid-cols-4"
        >
          {rail.map(({ n, label, id, Icon }, i) => (
            <Link
              key={id}
              to={{ pathname: "/solucoes", hash: `#${id}` }}
              className={cn(
                "group flex items-start gap-3 py-5 pr-4 transition-colors md:py-6",
                i > 0 && "md:border-l md:border-white/15 md:pl-6",
                i % 2 === 1 && "border-l border-white/15 pl-4 md:pl-6"
              )}
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-signal-400" strokeWidth={1.5} />
              <span>
                <span className="block font-mono text-[10.5px] tracking-[0.18em] text-white/40">{n}</span>
                <span className="mt-1 block text-[0.86rem] leading-snug text-white/80 transition-colors group-hover:text-white">
                  {label}
                </span>
              </span>
            </Link>
          ))}
        </motion.div>

        <div className="flex items-center justify-between pt-2 text-white/50">
          <button
            type="button"
            onClick={() => document.getElementById("manifesto")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] hover:text-white"
          >
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" /> Role para explorar
          </button>
          <button
            type="button"
            onClick={toggle}
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] hover:text-white"
            aria-label={playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pausar vídeo" : "Reproduzir vídeo"}
          </button>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.24em] inline-block">
      {children}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const text =
    "Conectamos tecnologia, pessoas e processos para que cada mercadoria esteja no lugar certo, no momento certo — com informação confiável em cada etapa da operação.";
  const words = text.split(" ");
  return (
    <section id="manifesto" className="bg-canvas py-24 md:py-36">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Eyebrow index="00">Manifesto</Eyebrow>
        </div>
        <div ref={ref} className="lg:col-span-9">
          <p className="font-display text-[1.9rem] font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AboutPreview() {
  const pillars = [
    { t: "Planejamento", d: "Cada operação começa com diagnóstico, dimensionamento e metas claras." },
    { t: "Tecnologia", d: "Sistemas, rastreabilidade e dados apoiando as decisões do dia a dia." },
    { t: "Pessoas", d: "Equipes capacitadas, com processos padronizados e responsabilidade." },
  ];
  return (
    <section className="bg-canvas pb-24 md:pb-36">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <CineImage id={PHOTO.teamShelves} alt="Equipe da operação conversando entre corredores de armazenagem" className="aspect-[4/5] w-full" sizes="(min-width:1024px) 50vw, 100vw" />
          <div className="absolute -bottom-6 right-0 hidden w-[46%] md:block">
            <CineImage id={PHOTO.scanItems} alt="Profissional registrando itens com tablet" className="aspect-square w-full border-[10px] border-canvas" sizes="25vw" />
          </div>
        </div>
        <div className="flex flex-col justify-center lg:col-span-6">
          <Eyebrow index="01">Sobre a Nexora</Eyebrow>
          <MaskLines
            className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl xl:text-6xl"
            lines={["Mais do que logística.", "Inteligência em cada operação."]}
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Atuamos no desenvolvimento de soluções logísticas integradas, conectando processos de recebimento,
              armazenamento, controle de estoque e distribuição — com planejamento estratégico, tecnologia e gestão de
              informações.
            </p>
          </Reveal>
          <div className="mt-10 border-t border-line">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={0.1 * i}>
                <div className="grid grid-cols-12 gap-4 border-b border-line py-5">
                  <span className="col-span-2 font-mono text-xs text-accent">0{i + 1}</span>
                  <span className="col-span-10 sm:col-span-3 font-display text-lg font-medium text-ink">{p.t}</span>
                  <span className="col-span-10 col-start-3 text-[0.95rem] text-muted sm:col-span-7">{p.d}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10">
            <TextLink to="/sobre">Conheça a Nexora</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function SolutionsIndex() {
  const [active, setActive] = useState(0);
  const current = SOLUTIONS[active];
  return (
    <section className="border-t border-line bg-surface py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="02">Nossas soluções</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl xl:text-6xl"
              lines={["Uma cadeia completa,", "do recebimento à entrega."]}
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="text-lg leading-relaxed text-muted">
              Oito frentes de atuação que se conectam para dar previsibilidade, controle e eficiência a operações cada vez
              mais complexas.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <ul className="border-t border-line-strong lg:col-span-7">
            {SOLUTIONS.map((s, i) => (
              <li key={s.id} className="border-b border-line-strong">
                <Link
                  to={{ pathname: "/solucoes", hash: `#${s.id}` }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-12 items-center gap-4 py-5 md:py-6"
                >
                  <span className={cn("col-span-2 font-mono text-xs transition-colors md:col-span-1", active === i ? "text-accent" : "text-muted")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="col-span-9 md:col-span-10">
                    <span
                      className={cn(
                        "block font-display text-xl font-medium tracking-tight transition-all duration-500 md:text-[1.7rem]",
                        active === i ? "translate-x-2 text-ink" : "text-ink/55"
                      )}
                    >
                      {s.title}
                    </span>
                    <AnimatePresence initial={false}>
                      {active === i && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="block overflow-hidden"
                        >
                          <span className="block translate-x-2 pt-2 text-[0.95rem] text-muted">{s.short}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  <ArrowUpRight
                    className={cn(
                      "col-span-1 h-5 w-5 justify-self-end transition-all duration-500",
                      active === i ? "text-accent" : "text-muted/50 group-hover:text-ink"
                    )}
                    strokeWidth={1.5}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-navy-900">
              <AnimatePresence mode="sync">
                <motion.div
                  key={current.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  <Img id={current.photo} alt={current.title} sizes="40vw" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7 text-white">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-signal-300">
                    {String(active + 1).padStart(2, "0")} / {String(SOLUTIONS.length).padStart(2, "0")}
                  </p>
                  <p className="mt-2 max-w-xs font-display text-2xl font-medium leading-tight">{current.title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Reveal className="mt-12">
          <ButtonLink to="/solucoes" variant="dark">
            Ver todas as soluções
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function FlowSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const stages = [
    { Icon: ScanLine, t: "Recebimento", d: "Conferência física e documental na chegada." },
    { Icon: Warehouse, t: "Armazenagem", d: "Endereçamento planejado por giro e volume." },
    { Icon: Boxes, t: "Estoque", d: "Saldos confiáveis e inventários contínuos." },
    { Icon: PackageCheck, t: "Separação", d: "Pedidos coletados, conferidos e embalados." },
    { Icon: Truck, t: "Expedição", d: "Cargas consolidadas e entregas acompanhadas." },
  ];
  return (
    <section className="bg-canvas py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="03">Fluxo operacional</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
              lines={["Um único fluxo,", "cinco etapas conectadas."]}
            />
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-12" delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              Quando as etapas compartilham a mesma informação, os erros deixam de se propagar e cada decisão passa a
              considerar o todo da operação.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 md:mt-20">
          <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-line-strong md:block" />
          <motion.div style={{ width }} className="absolute left-0 top-[22px] hidden h-px bg-signal-500 md:block" />
          <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
            {stages.map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li className="relative flex gap-5 md:block">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-canvas text-ink">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                  <div className="md:mt-7">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-accent">ETAPA {i + 1}</p>
                    <p className="mt-2 font-display text-xl font-medium text-ink">{t}</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function InfraRail() {
  const scroller = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 520), behavior: "smooth" });
  };
  return (
    <section className="overflow-hidden bg-navy-950 py-24 text-white md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow index="04" className="text-white/50">
              Infraestrutura
            </Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-5xl xl:text-6xl"
              lines={["Estrutura pensada", <span key="x" className="text-white/45">para cada movimento.</span>]}
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Ambientes anteriores"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-navy-950"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Próximos ambientes"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-navy-950"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pl-5 pr-5 md:pl-10 xl:pl-[max(3.5rem,calc((100vw_-_1360px)/2_+_3.5rem))]"
      >
        {SPACES.map((s, i) => (
          <Link
            key={s.id}
            to={{ pathname: "/infraestrutura", hash: `#${s.id}` }}
            className="group relative w-[78vw] shrink-0 snap-start sm:w-[420px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-800">
              <Img id={s.photo} alt={s.title} sizes="420px" className="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              <span className="absolute left-5 top-5 font-mono text-[11px] tracking-[0.18em] text-white/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-2xl font-medium">{s.title}</p>
                <p className="mt-1 text-sm text-white/65">{s.caption}</p>
              </div>
            </div>
          </Link>
        ))}
        <div className="w-px shrink-0" />
      </div>

      <div className="container-x mt-12">
        <TextLink to="/infraestrutura" className="text-white">
          Conheça nossa infraestrutura
        </TextLink>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AITeaser() {
  const figures = [
    { k: "Recebimento", a: "45 min", b: "12 min" },
    { k: "Precisão do estoque", a: "85%", b: "98%" },
    { k: "Aproveitamento do espaço", a: "65%", b: "90%" },
  ];
  return (
    <section className="bg-canvas py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Eyebrow index="05">Inteligência Artificial</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
              lines={["A mesma operação.", "Dois cenários."]}
            />
            <Reveal delay={0.1}>
              <p className="mt-7 text-lg leading-relaxed text-muted">
                Uma apresentação comparativa, etapa por etapa, mostrando como a Inteligência Artificial pode apoiar o
                recebimento, o controle de estoque, o armazenamento e o planejamento.
              </p>
              <dl className="mt-10 border-t border-line">
                {figures.map((f) => (
                  <div key={f.k} className="grid grid-cols-12 items-baseline gap-3 border-b border-line py-4">
                    <dt className="col-span-12 text-sm text-muted sm:col-span-6">{f.k}</dt>
                    <dd className="col-span-12 flex items-baseline gap-3 font-display text-xl text-ink sm:col-span-6 sm:justify-end">
                      <span className="text-muted line-through decoration-1">{f.a}</span>
                      <ArrowRight className="h-4 w-4 self-center text-accent" />
                      <span className="font-medium">{f.b}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Parâmetros ilustrativos · cenário simulado</p>
              <div className="mt-9">
                <ButtonLink to="/inteligencia-artificial">Ver a apresentação</ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Link to={{ pathname: "/inteligencia-artificial", hash: "#apresentacao" }} className="group relative grid grid-cols-2 gap-1.5 overflow-hidden" aria-label="Abrir a apresentação comparativa">
              <div className="relative aspect-[3/4] overflow-hidden bg-navy-900">
                <Img id={PHOTO.clipboardUniform} alt="Conferência manual com prancheta" sizes="35vw" className="grayscale-[0.7] transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-navy-950/45" />
                <span className="absolute left-4 top-4 rounded-full border border-white/30 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/80">
                  Sem IA
                </span>
              </div>
              <div className="relative aspect-[3/4] overflow-hidden bg-navy-900">
                <Img id={PHOTO.scanTablet} alt="Conferência assistida por tecnologia" sizes="35vw" className="transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-navy-950/25" />
                <div className="absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-signal-400/25 to-transparent" />
                <div className="absolute left-[18%] top-[30%] h-[28%] w-[44%] border border-signal-400/80">
                  <span className="absolute -top-6 left-0 bg-signal-500 px-2 py-0.5 font-mono text-[10px] text-navy-950">ITEM VALIDADO</span>
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-signal-500 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy-950">
                  Com IA
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
