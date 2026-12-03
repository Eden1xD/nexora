import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { NAV } from "@/data/content";
import { useTheme } from "@/lib/theme";
import { Logo } from "./Logo";
import { cn } from "@/utils/cn";
import { EASE } from "./ui";

export function ThemeToggle({ className, tone = "auto" }: { className?: string; tone?: "auto" | "light" }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={dark ? "Modo claro" : "Modo escuro"}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300",
        tone === "light" ? "border-white/25 text-white hover:bg-white/10" : "border-line-strong hover:bg-surface",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {dark ? <Sun className="h-[17px] w-[17px]" strokeWidth={1.6} /> : <Moon className="h-[17px] w-[17px]" strokeWidth={1.6} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 220 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: hidden && !open ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500",
          solid
            ? "border-b border-line bg-canvas/85 text-ink backdrop-blur-xl"
            : "border-b border-transparent bg-transparent text-white"
        )}
      >
        <div className={cn("flex items-center justify-between gap-6 px-5 transition-[height] duration-500 md:px-8 2xl:px-12", solid ? "h-[68px]" : "h-[84px]")}>
          <Link to="/" aria-label="Nexora Logistics — página inicial" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-[18px] min-[1400px]:flex 2xl:gap-7">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "group relative py-2 text-[13px] font-medium tracking-[0.01em] transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-70 hover:opacity-100"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px bg-signal-500 transition-all duration-500",
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle tone={solid ? "auto" : "light"} />
            <Link
              to="/tecnologia"
              className="group hidden items-center gap-2 rounded-full bg-signal-500 py-2.5 pl-5 pr-4 text-[13px] font-semibold text-navy-950 transition-colors duration-300 hover:bg-signal-400 md:inline-flex"
            >
              Explore nossa tecnologia
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors min-[1400px]:hidden",
                solid ? "border-line-strong hover:bg-surface" : "border-white/25 hover:bg-white/10"
              )}
            >
              {open ? <X className="h-[18px] w-[18px]" strokeWidth={1.6} /> : <Menu className="h-[18px] w-[18px]" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-navy-950 text-white"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="blueprint absolute inset-0 opacity-60" />
            <div className="relative flex min-h-full flex-col px-5 pb-10 pt-28 md:px-8">
              <nav aria-label="Menu" className="flex flex-col">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                    className="border-b border-white/10"
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        cn(
                          "flex items-baseline gap-5 py-4 font-display text-[1.7rem] font-medium tracking-tight transition-colors sm:text-4xl",
                          isActive ? "text-signal-400" : "text-white hover:text-signal-300"
                        )
                      }
                    >
                      <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/tecnologia"
                  className="inline-flex items-center gap-2 rounded-full bg-signal-500 px-6 py-3.5 text-sm font-semibold text-navy-950"
                >
                  Explore nossa tecnologia <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-auto pt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Conectando operações. Transformando resultados.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
