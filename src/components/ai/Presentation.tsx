import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Gauge, Maximize, Minimize, Pause, Play, Repeat, RotateCcw } from "lucide-react";
import { STEPS } from "@/data/aiSteps";
import { usePresentation, SPEEDS, type PresentationApi } from "./usePresentation";
import { Panel } from "./Panel";
import { Results } from "./Results";
import { EASE } from "@/components/ui";
import { cn } from "@/utils/cn";

export const START_EVENT = "nexora:start-presentation";

export function Presentation() {
  const api = usePresentation(STEPS.length);
  const ref = useRef<HTMLDivElement>(null);
  const [nativeFs, setNativeFs] = useState(false);
  const [pseudoFs, setPseudoFs] = useState(false);
  const full = nativeFs || pseudoFs;
  const firstView = useInView(ref, { amount: 0.35, once: true });
  const inView = useInView(ref, { amount: 0.25 });
  const resumeOnVisible = useRef(false);

  const current = STEPS[api.step];

  // Início automático quando a apresentação entra na tela
  const { started, play, pause, playing, restart, toggle, next, prev } = api;
  useEffect(() => {
    if (firstView && !started) play();
  }, [firstView, started, play]);

  // Disparo externo (botão "Iniciar apresentação")
  useEffect(() => {
    const h = () => restart();
    window.addEventListener(START_EVENT, h);
    return () => window.removeEventListener(START_EVENT, h);
  }, [restart]);

  // Pausa quando a aba fica oculta e retoma ao voltar
  useEffect(() => {
    const h = () => {
      if (document.hidden && playing) {
        resumeOnVisible.current = true;
        pause();
      } else if (!document.hidden && resumeOnVisible.current) {
        resumeOnVisible.current = false;
        play();
      }
    };
    document.addEventListener("visibilitychange", h);
    return () => document.removeEventListener("visibilitychange", h);
  }, [playing, pause, play]);

  // Tela cheia
  useEffect(() => {
    const h = () => setNativeFs(document.fullscreenElement === ref.current);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  useEffect(() => {
    if (!pseudoFs) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [pseudoFs]);

  const toggleFullscreen = useCallback(async () => {
    const el = ref.current;
    if (!el) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => undefined);
      return;
    }
    if (pseudoFs) {
      setPseudoFs(false);
      return;
    }
    if (document.fullscreenEnabled && el.requestFullscreen) {
      try {
        await el.requestFullscreen();
      } catch {
        setPseudoFs(true);
      }
    } else {
      setPseudoFs(true);
    }
  }, [pseudoFs]);

  // Atalhos de teclado
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (!(inView || full) || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select")) return;
      const onControl = !!target.closest("button, a");
      if (e.code === "Space" && !onControl) {
        e.preventDefault();
        toggle();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "f" || e.key === "F") {
        void toggleFullscreen();
      } else if (e.key === "r" || e.key === "R") {
        restart();
      } else if (e.key === "Escape" && pseudoFs) {
        setPseudoFs(false);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [inView, full, toggle, next, prev, restart, toggleFullscreen, pseudoFs]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex flex-col overflow-clip bg-navy-950 text-white",
        full ? "fixed inset-0 z-[80] h-[100dvh]" : "rounded-[4px] ring-1 ring-white/10",
        nativeFs && "static"
      )}
    >
      {/* Barra superior */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 md:px-6">
        <div className="flex min-w-0 items-baseline gap-4">
          <span className="tabular font-mono text-[11px] tracking-[0.18em] text-signal-300">
            ETAPA {String(api.step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
          </span>
          <AnimatePresence mode="wait">
            <motion.h3
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="truncate font-display text-lg font-medium tracking-[-0.01em] md:text-2xl"
            >
              {current.name}
            </motion.h3>
          </AnimatePresence>
        </div>
        <span className="hidden rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 sm:inline-block">
          Cenário simulado · dados ilustrativos
        </span>
      </div>

      <Timeline api={api} />

      {/* Palco */}
      <div
        className={cn(
          "relative",
          full ? "min-h-0 flex-1 overflow-y-auto lg:overflow-hidden" : "lg:h-[clamp(620px,calc(100svh_-_215px),900px)]"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {current.kind === "process" ? (
            <motion.div
              key="process"
              className="grid h-full grid-cols-1 md:grid-cols-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Panel side={current.manual} variant="manual" stepKey={current.id} intervalMs={api.interval} compact={!full} />
              <div className="md:border-l md:border-white/10">
                <Panel side={current.ai} variant="ai" stepKey={current.id} intervalMs={api.interval} compact={!full} />
              </div>
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.id}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-navy-950 font-mono text-xs text-white/80"
                  >
                    {String(api.step + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              className="h-full"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Results />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {api.finished && (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center bg-navy-950/85 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="px-6 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal-300">Apresentação concluída</p>
                <p className="mx-auto mt-4 max-w-md font-display text-3xl font-medium">Sete etapas, duas formas de operar.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={api.restart} className="inline-flex items-center gap-2 rounded-full bg-signal-500 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-signal-400">
                    <RotateCcw className="h-4 w-4" /> Reiniciar apresentação
                  </button>
                  <button type="button" onClick={() => api.goTo(STEPS.length - 1)} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm hover:bg-white hover:text-navy-950">
                    Manter resultados na tela
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Controls api={api} full={full} onFullscreen={toggleFullscreen} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Timeline({ api }: { api: PresentationApi }) {
  return (
    <div className="grid grid-cols-7 gap-1.5 px-4 pb-3 pt-3 md:gap-2 md:px-6" role="tablist" aria-label="Linha do tempo da apresentação">
      {STEPS.map((s, i) => {
        const past = i < api.step;
        const current = i === api.step;
        return (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={current}
            aria-label={`Etapa ${i + 1}: ${s.name}`}
            onClick={() => api.goTo(i)}
            className="group text-left"
          >
            <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/12">
              {past && <span className="absolute inset-0 bg-white/55" />}
              {current && <motion.span className="absolute inset-0 origin-left bg-signal-400" style={{ scaleX: api.progress }} />}
            </span>
            <span
              className={cn(
                "mt-2 hidden truncate text-[11px] transition-colors sm:block md:text-xs",
                current ? "text-white" : past ? "text-white/55" : "text-white/35 group-hover:text-white/70"
              )}
            >
              <span className="mr-1.5 font-mono text-[10px] text-white/35">{String(i + 1).padStart(2, "0")}</span>
              {s.short}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function CtrlButton({ onClick, label, children, active, className }: { onClick: () => void; label: string; children: React.ReactNode; active?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full border px-3 text-[13px] transition-colors duration-300",
        active ? "border-signal-400/60 bg-signal-500/15 text-signal-300" : "border-white/15 text-white/80 hover:border-white/40 hover:text-white",
        className
      )}
    >
      {children}
    </button>
  );
}

function Controls({ api, full, onFullscreen }: { api: PresentationApi; full: boolean; onFullscreen: () => void }) {
  const mainLabel = api.playing ? "Pausar" : api.started && !api.finished ? "Continuar" : "Reprodução automática";
  return (
    <div className="sticky bottom-0 z-30 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-navy-950/95 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center gap-2">
        <CtrlButton onClick={api.prev} label="Etapa anterior" className="w-10 px-0">
          <ChevronLeft className="h-4 w-4" />
        </CtrlButton>
        <button
          type="button"
          onClick={api.toggle}
          className="inline-flex h-10 min-w-[150px] items-center justify-center gap-2 rounded-full bg-white px-5 text-[13px] font-semibold text-navy-950 transition-colors hover:bg-signal-300"
        >
          {api.playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {mainLabel}
        </button>
        <CtrlButton onClick={api.next} label="Próxima etapa" className="w-10 px-0">
          <ChevronRight className="h-4 w-4" />
        </CtrlButton>
        <span className="ml-2 hidden items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/50 lg:flex">
          <span className={cn("h-1.5 w-1.5 rounded-full", api.playing ? "animate-pulse bg-signal-400" : "bg-white/40")} />
          {api.playing ? "Em reprodução" : "Pausado · dados mantidos na tela"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <CtrlButton onClick={api.restart} label="Reiniciar apresentação">
          <RotateCcw className="h-4 w-4" />
          <span className="hidden sm:inline">Reiniciar</span>
        </CtrlButton>
        <CtrlButton onClick={() => api.setLoop(!api.loop)} label="Reiniciar automaticamente ao final" active={api.loop}>
          <Repeat className="h-4 w-4" />
          <span className="hidden sm:inline">Repetir</span>
        </CtrlButton>
        <div className="flex h-10 items-center gap-1 rounded-full border border-white/15 pl-3 pr-1" role="group" aria-label="Velocidade da apresentação">
          <Gauge className="h-4 w-4 text-white/50" />
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => api.setSpeed(s)}
              aria-pressed={api.speed === s}
              title={`${(4 / s).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} s por etapa`}
              className={cn(
                "h-8 rounded-full px-2.5 font-mono text-[11px] transition-colors",
                api.speed === s ? "bg-white text-navy-950" : "text-white/60 hover:text-white"
              )}
            >
              {s.toLocaleString("pt-BR")}×
            </button>
          ))}
        </div>
        <span className="hidden font-mono text-[10.5px] text-white/45 xl:inline">
          {(api.interval / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s/etapa
        </span>
        <CtrlButton onClick={onFullscreen} label={full ? "Sair da tela cheia" : "Tela cheia"} className="w-10 px-0">
          {full ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
        </CtrlButton>
      </div>
    </div>
  );
}
