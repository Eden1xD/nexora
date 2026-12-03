import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV, SOLUTIONS } from "@/data/content";
import { Logo } from "./Logo";
import { ThemeToggle } from "./Header";

const TECH_LINKS = [
  { to: "/tecnologia", hash: "#plataforma", label: "Plataforma conectada" },
  { to: "/tecnologia", hash: "#pilares", label: "Rastreabilidade e dados" },
  { to: "/tecnologia", hash: "#jornada", label: "Jornada de transformação" },
  { to: "/inteligencia-artificial", hash: "#apresentacao", label: "Comparativo com e sem IA" },
  { to: "/inteligencia-artificial", hash: "#beneficios", label: "Benefícios e desafios da IA" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative">
        <div className="grid gap-10 border-b border-white/10 py-20 md:py-24 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:col-span-8 xl:text-[5.2rem]">
            Conectando operações.
            <span className="block text-white/40">Transformando resultados.</span>
          </h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              to="/contato"
              className="group inline-flex items-center gap-4 rounded-full border border-white/20 py-4 pl-7 pr-5 text-sm font-medium transition-colors duration-300 hover:border-signal-400 hover:bg-signal-500 hover:text-navy-950"
            >
              Fale com a Nexora
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-navy-950/10">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-[0.92rem] leading-relaxed text-white/60">
              Soluções integradas de logística, gestão de estoque, armazenamento estratégico, distribuição de mercadorias e
              inteligência operacional — conectando tecnologia, pessoas e processos.
            </p>
          </div>

          <FooterCol title="Navegação" className="lg:col-span-2">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline text-white/70 transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Soluções logísticas" className="lg:col-span-3">
            {SOLUTIONS.map((s) => (
              <li key={s.id}>
                <Link to={{ pathname: "/solucoes", hash: `#${s.id}` }} className="link-underline text-white/70 transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Tecnologia e inovação" className="lg:col-span-3">
            {TECH_LINKS.map((t) => (
              <li key={t.label}>
                <Link to={{ pathname: t.to, hash: t.hash }} className="link-underline text-white/70 transition-colors hover:text-white">
                  {t.label}
                </Link>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/10 py-8 text-[0.78rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p>© {new Date().getFullYear()} Nexora Logistics. Todos os direitos reservados.</p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/35">
              Projeto demonstrativo acadêmico · marca e conteúdos fictícios · dados comparativos simulados
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle tone="light" />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-white/80 transition-colors hover:bg-white hover:text-navy-950"
            >
              Voltar ao topo <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="eyebrow mb-5 text-white/40">{title}</h3>
      <ul className="space-y-3 text-[0.9rem]">{children}</ul>
    </div>
  );
}
