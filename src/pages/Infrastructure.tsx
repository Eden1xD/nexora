import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, HardHat, LayoutGrid, MonitorDot, ShieldCheck, X } from "lucide-react";
import { PageHero, CTABand } from "@/components/PageHero";
import { CineImage, Eyebrow, Img, MaskLines, Reveal, EASE } from "@/components/ui";
import { SPACES } from "@/data/content";
import { PHOTO } from "@/data/media";
import { cn } from "@/utils/cn";

const LAYOUT = [
  "md:col-span-7 aspect-[4/3]",
  "md:col-span-5 aspect-[4/5] md:mt-24",
  "md:col-span-5 aspect-[4/5]",
  "md:col-span-7 aspect-[4/3] md:mt-24",
  "md:col-span-6 aspect-[4/3]",
  "md:col-span-6 aspect-[4/3] md:mt-24",
  "md:col-span-7 aspect-[4/3]",
  "md:col-span-5 aspect-[4/5] md:mt-24",
];

const PRACTICES = [
  { t: "Circulação sinalizada", d: "Faixas de pedestres e rotas de equipamentos separadas e identificadas." },
  { t: "Inspeção de estruturas", d: "Verificação periódica de prateleiras, porta-paletes e docas." },
  { t: "Controle de acesso", d: "Entrada de pessoas e veículos registrada por área operacional." },
  { t: "Procedimentos padronizados", d: "Rotinas documentadas para recebimento, armazenagem e expedição." },
  { t: "Capacitação contínua", d: "Treinamentos de segurança e operação para todas as equipes." },
  { t: "Ambientes limpos e organizados", d: "Práticas de organização que reduzem riscos e retrabalho." },
];

export default function Infrastructure() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + SPACES.length) % SPACES.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <PageHero
        index="04"
        label="Infraestrutura"
        photo={PHOTO.emptyDC}
        lines={["Organização, segurança", <span key="b" className="text-white/50">e profissionalismo em cada metro.</span>]}
        text="Ambientes planejados para que mercadorias, pessoas e informações circulem com fluidez — do recebimento à expedição."
        scrollTarget="estrutura"
      />

      <section id="estrutura" className="bg-canvas py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="01">Estrutura operacional</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-5xl"
              lines={["Cada ambiente", "com uma função clara."]}
            />
          </div>
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {[
              { Icon: LayoutGrid, t: "Organização", d: "Setorização por fluxo e endereçamento visual de todas as áreas." },
              { Icon: ShieldCheck, t: "Segurança", d: "Sinalização, inspeções e procedimentos para pessoas e mercadorias." },
              { Icon: MonitorDot, t: "Controle", d: "Acompanhamento contínuo das operações a partir da central." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.1}>
                <div className="border-t border-line-strong pt-6">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-xl font-medium text-ink">{t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="container-x mt-20 grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-20">
          {SPACES.map((s, i) => (
            <figure key={s.id} id={s.id} className={cn("scroll-mt-28", LAYOUT[i].split(" ").filter((c) => c.startsWith("md:")).join(" "))}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full text-left"
                aria-label={`Ampliar imagem: ${s.title}`}
              >
                <CineImage
                  id={s.photo}
                  alt={s.title}
                  className={cn("w-full", LAYOUT[i].split(" ").filter((c) => c.startsWith("aspect")).join(" "))}
                  sizes="(min-width:768px) 58vw, 100vw"
                />
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-950 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
              <Reveal>
                <figcaption className="mt-6 grid grid-cols-12 gap-4">
                  <span className="col-span-2 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div className="col-span-10">
                    <h3 className="font-display text-2xl font-medium text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm font-medium text-ink-soft">{s.caption}</p>
                    <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </figcaption>
              </Reveal>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="02">Boas práticas</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-medium leading-[1.05] text-ink md:text-5xl">Segurança como rotina.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Práticas operacionais que sustentam um ambiente organizado, seguro e previsível para todos.
            </p>
            <HardHat className="mt-10 h-8 w-8 text-accent" strokeWidth={1.25} />
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {PRACTICES.map((p, i) => (
              <Reveal key={p.t} delay={(i % 2) * 0.1}>
                <li className="border-t border-line-strong py-7">
                  <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-xl font-medium text-ink">{p.t}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{p.d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTABand photo={PHOTO.controlModern} title={["Conheça de perto", "a nossa operação."]} />

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-navy-950/97 text-white backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-label={SPACES[open].title}
          >
            <div className="flex items-center justify-between px-5 py-5 md:px-10">
              <p className="font-mono text-xs tracking-[0.18em] text-white/60">
                {String(open + 1).padStart(2, "0")} / {String(SPACES.length).padStart(2, "0")} — INFRAESTRUTURA
              </p>
              <button type="button" onClick={close} aria-label="Fechar" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-navy-950">
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative flex-1 px-5 md:px-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={open}
                  className="absolute inset-x-5 inset-y-0 overflow-hidden md:inset-x-24"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Img id={SPACES[open].photo} alt={SPACES[open].title} eager className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Ambiente anterior" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/60 hover:bg-white hover:text-navy-950 md:left-8">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Próximo ambiente" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/60 hover:bg-white hover:text-navy-950 md:right-8">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            <div className="px-5 py-6 md:px-10">
              <h3 className="font-display text-2xl font-medium md:text-3xl">{SPACES[open].title}</h3>
              <p className="mt-1 max-w-2xl text-white/65">{SPACES[open].text}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
