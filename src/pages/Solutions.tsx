import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PageHero, CTABand } from "@/components/PageHero";
import { CineImage, Eyebrow, MaskLines, Reveal, ButtonLink } from "@/components/ui";
import { SOLUTIONS } from "@/data/content";
import { PHOTO } from "@/data/media";
import { cn } from "@/utils/cn";

export default function Solutions() {
  const [active, setActive] = useState(SOLUTIONS[0].id);

  useEffect(() => {
    const els = SOLUTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
  };

  const activeIndex = SOLUTIONS.findIndex((s) => s.id === active);

  return (
    <>
      <PageHero
        index="03"
        label="Nossas soluções"
        photo={PHOTO.workersBoxes}
        lines={["Soluções integradas", <span key="b" className="text-white/50">para operações que não param.</span>]}
        text="Do recebimento à distribuição, cada solução foi pensada para funcionar sozinha — e render ainda mais quando conectada às demais."
        scrollTarget="lista"
      />

      <section id="lista" className="bg-canvas py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <Eyebrow>Índice</Eyebrow>
              <ul className="mt-6 border-l border-line">
                {SOLUTIONS.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => go(s.id)}
                      className={cn(
                        "relative -ml-px flex w-full items-baseline gap-3 border-l py-2.5 pl-5 text-left text-[0.92rem] transition-colors duration-300",
                        active === s.id ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
                      )}
                    >
                      <span className="font-mono text-[10.5px]">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-8 h-px w-full bg-line">
                <motion.div className="h-px bg-accent" animate={{ width: `${((activeIndex + 1) / SOLUTIONS.length) * 100}%` }} transition={{ duration: 0.6 }} />
              </div>
              <p className="mt-3 font-mono text-[11px] text-muted">
                {String(activeIndex + 1).padStart(2, "0")} / {String(SOLUTIONS.length).padStart(2, "0")}
              </p>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {SOLUTIONS.map((s, i) => (
              <article key={s.id} id={s.id} className="scroll-mt-28 border-t border-line-strong pb-20 pt-10 first:border-t-0 first:pt-0 md:pb-28">
                <div className="flex items-baseline justify-between gap-6">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")} — Solução</span>
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:block">{s.short}</span>
                </div>
                <MaskLines
                  className="mt-5 font-display text-[2.1rem] font-medium leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl"
                  lines={[s.title]}
                />
                <CineImage id={s.photo} alt={s.title} className="mt-10 aspect-[16/9] w-full" sizes="(min-width:1024px) 70vw, 100vw" />
                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  <Reveal>
                    <p className="text-lg leading-relaxed text-ink-soft">{s.lead}</p>
                  </Reveal>
                  <Reveal delay={0.12}>
                    <div className="border-l-2 border-accent pl-6">
                      <p className="eyebrow text-accent">Por que é importante</p>
                      <p className="mt-3 leading-relaxed text-muted">{s.why}</p>
                    </div>
                    <ul className="mt-8 space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[0.95rem] text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-24 text-white md:py-32">
        <div className="container-x">
          <Eyebrow className="text-white/50">Integração ponta a ponta</Eyebrow>
          <MaskLines
            className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-6xl"
            lines={["Cada solução alimenta", <span key="x" className="text-white/45">a próxima decisão.</span>]}
          />
          <div className="mt-16 flex flex-wrap items-center gap-x-3 gap-y-4">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.05} className="flex items-center gap-3">
                <Link
                  to={{ pathname: "/solucoes", hash: `#${s.id}` }}
                  className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/85 transition-colors hover:border-signal-400 hover:text-signal-300"
                >
                  {s.title}
                </Link>
                {i < SOLUTIONS.length - 1 && <ArrowRight className="h-4 w-4 text-white/30" />}
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <ButtonLink to="/tecnologia">Veja a tecnologia por trás</ButtonLink>
          </Reveal>
        </div>
      </section>

      <CTABand photo={PHOTO.highwayTruck} />
    </>
  );
}
