import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, CircleCheck, ClipboardList, Timer } from "lucide-react";
import type { Side, Stat } from "@/data/aiSteps";
import { CountUp, Img, EASE } from "@/components/ui";
import { cn } from "@/utils/cn";

const BOXES = [
  { l: "10%", t: "16%", w: "34%", h: "24%" },
  { l: "52%", t: "10%", w: "32%", h: "22%" },
  { l: "36%", t: "36%", w: "30%", h: "16%" },
];

type Props = {
  side: Side;
  variant: "manual" | "ai";
  stepKey: string;
  intervalMs: number;
  compact?: boolean;
};

export function Panel({ side, variant, stepKey, intervalMs, compact }: Props) {
  const ai = variant === "ai";
  return (
    <div className="relative isolate flex h-full min-h-[640px] flex-col overflow-hidden bg-navy-900 lg:min-h-0">
      {/* Imagem com transição cinematográfica */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={stepKey}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.9, ease: "easeOut" }, scale: { duration: 6, ease: "linear" } }}
          >
            <Img
              id={side.photo}
              alt={side.op}
              sizes="(min-width:768px) 50vw, 100vw"
              eager
              className={cn(ai ? "saturate-[1.05]" : "grayscale-[0.85] sepia-[0.15] contrast-[0.95]")}
            />
          </motion.div>
        </AnimatePresence>
        <div className={cn("absolute inset-0", ai ? "bg-navy-950/30" : "bg-navy-950/45")} />
        <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-navy-950 via-navy-950/92 to-transparent" />
        {ai && (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[12%] animate-scan bg-gradient-to-b from-transparent via-signal-400/20 to-transparent" />
            <div className="blueprint pointer-events-none absolute inset-0 opacity-30" />
          </>
        )}
      </div>

      {/* Cabeçalho do ambiente */}
      <div className="flex items-start justify-between gap-3 p-5 md:p-7">
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em]",
            ai ? "bg-signal-500 text-navy-950" : "border border-white/30 bg-navy-950/40 text-white/85 backdrop-blur"
          )}
        >
          {ai ? <BrainCircuit className="h-3.5 w-3.5" strokeWidth={2} /> : <ClipboardList className="h-3.5 w-3.5" strokeWidth={1.75} />}
          {ai ? "Com IA · Logística inteligente" : "Sem IA · Logística tradicional"}
        </span>
      </div>

      {/* HUD do lado inteligente / anotações do lado tradicional */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[46%]">
        <AnimatePresence mode="wait">
          <motion.div key={stepKey} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {ai
              ? side.tags.map((tag, i) => (
                  <motion.div
                    key={tag}
                    className="absolute hidden border border-signal-400/80 sm:block"
                    style={{ left: BOXES[i].l, top: `calc(${BOXES[i].t} + 44px)`, width: BOXES[i].w, height: BOXES[i].h }}
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.35 + i * 0.25 }}
                  >
                    <span className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-signal-300" />
                    <span className="absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-signal-300" />
                    <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-signal-300" />
                    <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-signal-300" />
                    <span className="absolute -top-[22px] left-0 whitespace-nowrap bg-signal-500 px-1.5 py-0.5 font-mono text-[10px] font-medium text-navy-950">
                      {tag}
                    </span>
                  </motion.div>
                ))
              : (
                <div className="absolute left-5 top-[64px] flex flex-wrap gap-2 md:left-7">
                  {side.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.15 }}
                      className="rounded-sm bg-white/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70 backdrop-blur"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Conteúdo */}
      <div className="mt-auto p-5 md:p-7 xl:p-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={stepKey}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
              exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
            }}
          >
            <Item>
              <h3 className="font-display text-[1.45rem] font-medium leading-tight tracking-[-0.02em] text-white md:text-[1.7rem] xl:text-[2rem]">{side.op}</h3>
            </Item>

            <Item className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
              <HeroStat stat={side.hero} ai={ai} compact={compact} />
              <div className="flex gap-6">
                {side.stats.map((s) => (
                  <SmallStat key={s.label} stat={s} />
                ))}
              </div>
            </Item>

            <Item className="mt-6">
              <ProgressBar side={side} ai={ai} intervalMs={intervalMs} stepKey={stepKey} />
            </Item>

            <Item className="mt-5 grid grid-cols-2 gap-5">
              {side.kpis.map((k) => (
                <Meter key={k.label} label={k.label} value={k.value} ai={ai} />
              ))}
            </Item>

            <Item className="mt-6 border-t border-white/10 pt-5">
              <p className="max-w-xl text-[0.95rem] leading-relaxed text-white/75 xl:text-[1.02rem]">{side.text}</p>
            </Item>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Item({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
    >
      {children}
    </motion.div>
  );
}

function HeroStat({ stat, ai, compact }: { stat: Stat; ai: boolean; compact?: boolean }) {
  return (
    <div>
      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">{stat.label}</p>
      {stat.value !== undefined ? (
        <p className={cn("mt-1 font-display font-medium leading-none tracking-[-0.04em]", ai ? "text-signal-300" : "text-white", compact ? "text-5xl" : "text-6xl xl:text-7xl")}>
          <CountUp value={stat.value} decimals={stat.decimals} />
          <span className="ml-1.5 text-[0.38em] font-normal tracking-normal text-white/60">{stat.unit}</span>
        </p>
      ) : (
        <p className={cn("mt-2 max-w-[22ch] font-display text-xl font-medium leading-snug md:text-2xl", ai ? "text-signal-300" : "text-white")}>{stat.text}</p>
      )}
    </div>
  );
}

function SmallStat({ stat }: { stat: Stat }) {
  return (
    <div className="min-w-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">{stat.label}</p>
      <p className="mt-1 font-display text-lg font-medium text-white md:text-xl">
        {stat.value !== undefined ? (
          <>
            <CountUp value={stat.value} decimals={stat.decimals} />
            <span className="ml-1 text-sm font-normal text-white/55">{stat.unit}</span>
          </>
        ) : (
          <span className="text-base md:text-lg">{stat.text}</span>
        )}
      </p>
    </div>
  );
}

function ProgressBar({ side, ai, intervalMs, stepKey }: { side: Side; ai: boolean; intervalMs: number; stepKey: string }) {
  const [p, setP] = useState(0);
  const timeBased = side.hero.unit === "min" && side.progress.target === 100;
  const duration = Math.max(0.5, (intervalMs / 1000) * side.progress.speed);

  useEffect(() => {
    setP(0);
    const c = animate(0, 1, { duration, ease: timeBased ? "linear" : [0.16, 1, 0.3, 1], onUpdate: setP });
    return () => c.stop();
  }, [stepKey, duration, timeBased]);

  const done = p >= 1;
  const pct = Math.round(p * side.progress.target);
  const minutes = timeBased && side.hero.value ? Math.round(p * side.hero.value) : null;

  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-[0.8rem]">
        <span className={cn("flex items-center gap-2", done ? (ai ? "text-signal-300" : "text-white") : "text-white/65")}>
          {done ? <CircleCheck className="h-4 w-4" strokeWidth={1.75} /> : <Timer className="h-4 w-4 animate-pulse" strokeWidth={1.75} />}
          {done ? side.progress.done : side.progress.label}
        </span>
        <span className="tabular font-mono text-[11px] text-white/60">
          {minutes !== null ? `${minutes} min simulados · ` : ""}
          {pct}%
        </span>
      </div>
      <div className="relative mt-2.5 h-[5px] overflow-hidden rounded-full bg-white/10">
        <div
          className={cn("absolute inset-y-0 left-0 rounded-full", ai ? "bg-signal-400" : "bg-white/70")}
          style={{ width: `${p * side.progress.target}%` }}
        />
      </div>
    </div>
  );
}

function Meter({ label, value, ai }: { label: string; value: number; ai: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-[0.75rem] text-white/55">{label}</span>
        <span className="tabular font-mono text-[11px] text-white/80">
          <CountUp value={value} />
          /100
        </span>
      </div>
      <div className="mt-2 flex gap-[3px]">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className={cn("h-2 flex-1 rounded-[1px]", i < Math.round(value / 5) ? (ai ? "bg-signal-400" : "bg-white/60") : "bg-white/10")}
            initial={{ opacity: 0, scaleY: 0.3 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: 0.2 + i * 0.025, duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}
