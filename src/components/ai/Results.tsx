import { motion } from "framer-motion";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { RESULTS } from "@/data/aiSteps";
import { CountUp, EASE } from "@/components/ui";

const SHORT: Record<string, string> = {
  "Tempo operacional": "Tempo",
  "Precisão do estoque": "Precisão",
  "Organização do armazenamento": "Organização",
  Produtividade: "Produtividade",
  "Aproveitamento do espaço": "Espaço",
  "Capacidade de planejamento": "Planejamento",
};

export function Results() {
  const data = RESULTS.map((r) => ({ ...r, axis: SHORT[r.metric] ?? r.metric }));
  return (
    <div className="grid h-full grid-cols-1 overflow-y-auto bg-navy-950 md:grid-cols-2 md:overflow-hidden">
      {/* Área esquerda: radar comparativo */}
      <div className="relative flex min-h-[520px] flex-col border-white/10 p-5 md:border-r md:p-8 lg:min-h-0">
        <div className="blueprint pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">Índice de desempenho · 0 a 100</p>
          <h3 className="mt-2 font-display text-2xl font-medium text-white md:text-3xl">Visão geral das operações</h3>
          <div className="mt-4 flex flex-wrap gap-5 text-[0.8rem] text-white/70">
            <span className="flex items-center gap-2"><span className="h-[3px] w-5 rounded bg-[#8b9bb4]" /> Logística tradicional</span>
            <span className="flex items-center gap-2"><span className="h-[3px] w-5 rounded bg-signal-400" /> Logística inteligente</span>
          </div>
        </div>
        <div className="relative mt-2 min-h-[340px] flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} outerRadius="72%" margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.12)" />
              <PolarAngleAxis dataKey="axis" tick={{ fill: "rgba(233,238,245,0.75)", fontSize: 12, fontFamily: "Inter" }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Sem IA" dataKey="manual" stroke="#8b9bb4" fill="#8b9bb4" fillOpacity={0.14} strokeWidth={1.5} isAnimationActive animationDuration={1200} />
              <Radar name="Com IA" dataKey="ai" stroke="#3fd6c4" fill="#17bfae" fillOpacity={0.28} strokeWidth={2} isAnimationActive animationBegin={300} animationDuration={1400} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Área direita: barras por indicador */}
      <div className="flex flex-col p-5 md:p-8">
        <div className="grid grid-cols-3 gap-4 border-b border-white/10 pb-6">
          {[
            { k: "Tempo operacional total", a: 215, b: 46, u: "min" },
            { k: "Precisão do estoque", a: 85, b: 98, u: "%" },
            { k: "Aproveitamento do espaço", a: 65, b: 90, u: "%" },
          ].map((s) => (
            <div key={s.k}>
              <p className="font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-white/45">{s.k}</p>
              <p className="mt-2 font-display text-sm text-white/45 line-through decoration-white/30">
                {s.a} {s.u}
              </p>
              <p className="font-display text-3xl font-medium tracking-[-0.03em] text-signal-300 md:text-4xl">
                <CountUp value={s.b} />
                <span className="ml-1 text-base text-white/55">{s.u}</span>
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-2 flex-1 space-y-0">
          {RESULTS.map((r, i) => (
            <li key={r.metric} className="border-b border-white/10 py-3 last:border-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[0.88rem] text-white/85">{r.metric}</span>
                <span className="font-mono text-[10.5px] text-white/45">{r.detail}</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <Bar value={r.manual} color="bg-[#8b9bb4]" delay={0.1 + i * 0.08} />
                <Bar value={r.ai} color="bg-signal-400" delay={0.35 + i * 0.08} strong />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
          Parâmetros ilustrativos de um cenário simulado — não representam resultados reais de uma empresa.
        </p>
      </div>
    </div>
  );
}

function Bar({ value, color, delay, strong }: { value: number; color: string; delay: number; strong?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-white/[0.07]">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: EASE, delay }}
        />
      </div>
      <span className={`tabular w-8 text-right font-mono text-[11px] ${strong ? "text-signal-300" : "text-white/55"}`}>
        <CountUp value={value} duration={1.4} />
      </span>
    </div>
  );
}
