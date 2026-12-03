import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { px, pxSet } from "@/data/media";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Imagem responsiva ---------- */
export function Img({
  id,
  alt,
  className,
  sizes = "100vw",
  eager = false,
}: {
  id: number;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={px(id, 1600)}
      srcSet={pxSet(id)}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

/* ---------- Revelação suave ao rolar ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Título com linhas mascaradas ---------- */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  as = "h2",
  immediate = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
  immediate?: boolean;
}) {
  const Tag = as;
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const show = immediate || inView;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={cn("block", lineClassName)}
            initial={{ y: "105%" }}
            animate={show ? { y: "0%" } : { y: "105%" }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ---------- Imagem com cortina e parallax ---------- */
export function CineImage({
  id,
  alt,
  className,
  sizes,
  parallax = true,
}: {
  id: number;
  alt: string;
  className?: string;
  sizes?: string;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-6%", "6%"] : ["0%", "0%"]);
  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden bg-navy-800", className)}
      initial={{ clipPath: "inset(12% 0% 12% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.div className="absolute inset-[-8%]" style={{ y }}>
        <Img id={id} alt={alt} sizes={sizes} />
      </motion.div>
    </motion.div>
  );
}

/* ---------- Rótulo de seção ---------- */
export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("eyebrow flex items-center gap-3 text-muted", className)}>
      {index && <span className="text-accent">{index}</span>}
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  );
}

/* ---------- Botões / links ---------- */
type BtnProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "light" | "ghost" | "dark";
  className?: string;
  onClick?: () => void;
};

export function ButtonLink({ to, children, variant = "primary", className, onClick }: BtnProps) {
  const styles = {
    primary: "bg-signal-500 text-navy-950 hover:bg-signal-400",
    light: "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy-950",
    ghost: "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-canvas",
    dark: "bg-navy-900 text-white hover:bg-navy-700 dark:bg-white dark:text-navy-950 dark:hover:bg-signal-300",
  }[variant];
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full py-3.5 pl-6 pr-5 text-[0.92rem] font-medium transition-colors duration-300",
        styles,
        className
      )}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
    </Link>
  );
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn("group inline-flex items-center gap-2 text-[0.92rem] font-medium text-ink", className)}>
      <span className="link-underline pb-0.5">{children}</span>
      <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
    </Link>
  );
}

/* ---------- Contador animado ---------- */
export function useCountUp(target: number, duration = 1.2, start = true, decimals = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [target, duration, start]);
  return val.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function CountUp({
  value,
  decimals = 0,
  duration = 1.2,
  className,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const text = useCountUp(value, duration, true, decimals);
  return <span className={cn("tabular", className)}>{text}</span>;
}
