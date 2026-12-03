import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Pause, Play } from "lucide-react";
import { Img, MaskLines, EASE, ButtonLink, TextLink, Eyebrow, Reveal, CineImage } from "./ui";
import { px } from "@/data/media";
import { cn } from "@/utils/cn";

type Props = {
  index: string;
  label: string;
  lines: ReactNode[];
  text: ReactNode;
  photo: number;
  video?: string;
  tall?: boolean;
  children?: ReactNode;
  scrollTarget?: string;
};

export function PageHero({ index, label, lines, text, photo, video, tall = false, children, scrollTarget }: Props) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const toggleVideo = () => {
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

  const goNext = () => {
    const el = scrollTarget ? document.getElementById(scrollTarget) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className={cn(
        "grain relative isolate flex overflow-hidden bg-navy-950 text-white",
        tall ? "min-h-[100svh]" : "min-h-[78svh] md:min-h-[86svh]"
      )}
    >
      <motion.div className="absolute inset-0 -z-10" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          {video ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={video}
              poster={px(photo, 1920)}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <Img id={photo} alt="" eager />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,11,24,0.92)_0%,rgba(4,11,24,0.7)_45%,rgba(4,11,24,0.25)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-x relative flex w-full flex-col justify-end pb-14 pt-36 md:pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="eyebrow mb-8 flex items-center gap-3 text-white/60"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Nexora
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-signal-400">{index}</span>
          <span>{label}</span>
        </motion.div>

        <MaskLines
          as="h1"
          immediate
          delay={0.35}
          lines={lines}
          className="max-w-5xl font-display text-[2.6rem] font-medium leading-[1.0] tracking-[-0.035em] sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.85 }}
          className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="max-w-xl text-[1.05rem] leading-relaxed text-white/75 lg:col-span-6 md:text-lg">{text}</div>
          {children && <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">{children}</div>}
        </motion.div>

        <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-5">
          <button
            type="button"
            onClick={goNext}
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-white">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            Continuar
          </button>
          {video && (
            <button
              type="button"
              onClick={toggleVideo}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
              aria-label={playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pausar vídeo" : "Reproduzir vídeo"}
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}

export function CTABand({
  photo,
  title = ["Vamos desenhar a próxima", "etapa da sua operação?"],
  text = "Converse com a nossa equipe sobre armazenagem, controle de estoque, distribuição e a aplicação de tecnologia na sua cadeia logística.",
}: {
  photo: number;
  title?: string[];
  text?: string;
}) {
  return (
    <section className="bg-canvas py-20 md:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[4px] bg-navy-900 text-white">
          <div className="absolute inset-0 opacity-35">
            <CineImage id={photo} alt="" className="h-full w-full" parallax />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
          <div className="relative grid gap-10 px-6 py-16 sm:px-12 md:py-20 lg:grid-cols-12 lg:items-end lg:px-16">
            <div className="lg:col-span-8">
              <Eyebrow className="text-white/60">Próximo passo</Eyebrow>
              <MaskLines
                lines={title}
                className="mt-6 font-display text-4xl font-medium leading-[1.03] tracking-[-0.03em] md:text-6xl"
              />
            </div>
            <Reveal className="space-y-7 lg:col-span-4" delay={0.2}>
              <p className="text-white/70">{text}</p>
              <div className="flex flex-wrap items-center gap-5">
                <ButtonLink to="/contato">Fale com a Nexora</ButtonLink>
                <TextLink to="/inteligencia-artificial" className="text-white">
                  Ver o comparativo com IA
                </TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
