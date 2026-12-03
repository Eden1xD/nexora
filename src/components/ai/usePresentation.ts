import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";

export const BASE_INTERVAL = 4000; // 4 segundos por etapa (padrão)
export const SPEEDS = [0.5, 0.75, 1, 1.5, 2] as const;

/**
 * Motor da apresentação: controla a etapa atual, a reprodução automática,
 * a velocidade e o progresso (0–1) da etapa — sem recarregar a página.
 */
export function usePresentation(count: number) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [loop, setLoop] = useState(true);
  const [finished, setFinished] = useState(false);
  const progress = useMotionValue(0);
  const elapsed = useRef(0);

  const interval = BASE_INTERVAL / speed;
  // A etapa final (resultados) permanece o dobro do tempo para leitura dos gráficos.
  const durationFor = useCallback((s: number) => (s === count - 1 ? interval * 2 : interval), [count, interval]);

  const resetTimer = useCallback(() => {
    elapsed.current = 0;
    progress.set(0);
  }, [progress]);

  useEffect(() => {
    resetTimer();
  }, [step, resetTimer]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      elapsed.current += dt;
      const p = Math.min(1, elapsed.current / durationFor(step));
      progress.set(p);
      if (p >= 1) {
        if (step < count - 1) setStep(step + 1);
        else if (loop) setStep(0);
        else {
          setPlaying(false);
          setFinished(true);
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, step, loop, count, durationFor, progress]);

  const play = useCallback(() => {
    setStarted(true);
    if (finished) {
      setFinished(false);
      setStep(0);
      resetTimer();
    }
    setPlaying(true);
  }, [finished, resetTimer]);

  const pause = useCallback(() => setPlaying(false), []);
  const toggle = useCallback(() => (playing ? pause() : play()), [playing, pause, play]);

  const goTo = useCallback(
    (i: number) => {
      setStarted(true);
      setFinished(false);
      setStep(((i % count) + count) % count);
      resetTimer();
    },
    [count, resetTimer]
  );

  const next = useCallback(() => goTo(step + 1), [goTo, step]);
  const prev = useCallback(() => goTo(step - 1), [goTo, step]);

  const restart = useCallback(() => {
    setStarted(true);
    setFinished(false);
    setStep(0);
    resetTimer();
    setPlaying(true);
  }, [resetTimer]);

  return {
    step,
    playing,
    started,
    speed,
    loop,
    finished,
    progress,
    interval,
    setSpeed,
    setLoop,
    play,
    pause,
    toggle,
    next,
    prev,
    goTo,
    restart,
  };
}

export type PresentationApi = ReturnType<typeof usePresentation>;
