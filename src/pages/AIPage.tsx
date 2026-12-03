import {
  ArrowRight,
  Brain,
  Cable,
  ClipboardCheck,
  Database,
  Eye,
  GraduationCap,
  Layers,
  Lock,
  Play,
  Recycle,
  Scale,
  ShieldCheck,
  Target,
  UserCheck,
  Wallet,
  Zap,
  Keyboard,
} from "lucide-react";
import { PageHero, CTABand } from "@/components/PageHero";
import { CineImage, Eyebrow, MaskLines, Reveal } from "@/components/ui";
import { Presentation, START_EVENT } from "@/components/ai/Presentation";
import { PHOTO, VIDEO, px, pxSet } from "@/data/media";
import { STEPS } from "@/data/aiSteps";
import { useEffect } from "react";

const BENEFITS = [
  { Icon: ShieldCheck, t: "Redução de erros", d: "Conferências e registros apoiados por leitura e validação automática diminuem falhas de digitação e contagem." },
  { Icon: Target, t: "Melhoria do planejamento", d: "Tendências e sazonalidades identificadas com antecedência ajudam a decidir quando e quanto repor." },
  { Icon: Zap, t: "Agilidade operacional", d: "Rotas, endereços e sequências sugeridos reduzem deslocamentos e tempos de execução." },
  { Icon: Layers, t: "Melhor organização", d: "O espaço é ocupado com critério, considerando giro, volume e movimentação dos produtos." },
  { Icon: Brain, t: "Apoio à tomada de decisões", d: "Informações consolidadas e alertas oferecem uma visão mais clara para decisões rápidas." },
  { Icon: Recycle, t: "Redução de desperdícios", d: "Menos excesso de estoque, menos retrabalho e menos movimentações desnecessárias." },
];

const CHALLENGES = [
  { Icon: Wallet, t: "Investimento inicial", d: "Sistemas, equipamentos e integração exigem planejamento financeiro e implantação gradual." },
  { Icon: GraduationCap, t: "Capacitação dos profissionais", d: "As equipes precisam compreender as ferramentas para interpretar e questionar suas sugestões." },
  { Icon: Database, t: "Qualidade dos dados", d: "Modelos dependem de dados corretos e atualizados; cadastros inconsistentes geram respostas ruins." },
  { Icon: Cable, t: "Integração com sistemas existentes", d: "Conectar a IA ao WMS e a outros sistemas requer padronização e testes cuidadosos." },
  { Icon: Lock, t: "Segurança das informações", d: "Dados operacionais e comerciais precisam de controle de acesso e proteção adequados." },
  { Icon: Eye, t: "Necessidade de supervisão humana", d: "As sugestões devem ser acompanhadas e validadas por profissionais responsáveis." },
];

// Pré-carrega as imagens das etapas para transições sem espaços vazios.
let preloaded = false;
function preloadStepImages() {
  if (preloaded) return;
  preloaded = true;
  STEPS.forEach((s) => {
    if (s.kind !== "process") return;
    [s.manual.photo, s.ai.photo].forEach((id) => {
      const img = new Image();
      img.sizes = "(min-width:768px) 50vw, 100vw";
      img.srcset = pxSet(id);
      img.src = px(id, 1600);
    });
  });
}

function startPresentation() {
  document.getElementById("apresentacao")?.scrollIntoView({ behavior: "smooth", block: "start" });
  // Aguarda a rolagem suave terminar para iniciar a etapa 1 do começo.
  window.setTimeout(() => window.dispatchEvent(new Event(START_EVENT)), 700);
}

export default function AIPage() {
  useEffect(() => {
    preloadStepImages();
  }, []);

  return (
    <>
      <PageHero
        index="06"
        label="Inteligência Artificial"
        photo={PHOTO.conveyorAuto}
        video={VIDEO.aiHero}
        tall
        lines={["Uma nova era", <span key="b" className="text-white/50">para a logística.</span>]}
        text="Descubra como a Inteligência Artificial transforma o controle de estoque, o armazenamento e a eficiência das operações."
        scrollTarget="como-ler"
      >
        <button
          type="button"
          onClick={startPresentation}
          className="group inline-flex items-center gap-3 rounded-full bg-signal-500 py-3.5 pl-6 pr-5 text-[0.92rem] font-medium text-navy-950 transition-colors hover:bg-signal-400"
        >
          Iniciar apresentação
          <Play className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => document.getElementById("beneficios")?.scrollIntoView({ behavior: "smooth" })}
          className="inline-flex items-center gap-3 rounded-full border border-white/30 py-3.5 pl-6 pr-5 text-[0.92rem] font-medium text-white transition-colors hover:bg-white hover:text-navy-950"
        >
          Benefícios e desafios
          <ArrowRight className="h-4 w-4" />
        </button>
      </PageHero>

      {/* Como ler a apresentação */}
      <section id="como-ler" className="bg-canvas pb-14 pt-24 md:pt-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index="01">Demonstração comparativa</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-6xl"
              lines={["Duas operações.", "Os mesmos processos."]}
            />
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8 lg:pt-10" delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              À esquerda, uma operação tradicional, sem Inteligência Artificial. À direita, a mesma atividade apoiada por IA.
              A cada 4 segundos, os dois ambientes avançam juntos para o próximo processo logístico.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
              <div>
                <p className="flex items-center gap-2 font-medium text-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8b9bb4]" /> Logística tradicional
                </p>
                <p className="mt-1 text-muted">Processos manuais e conferências periódicas.</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-medium text-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-signal-500" /> Logística inteligente
                </p>
                <p className="mt-1 text-muted">Análise de dados, alertas e sugestões automáticas.</p>
              </div>
            </div>
            <p className="mt-6 flex items-start gap-2 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-muted">
              <Keyboard className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Atalhos: espaço pausa/continua · ← → navegam · F tela cheia · R reinicia
            </p>
          </Reveal>
        </div>
      </section>

      {/* Apresentação */}
      <section id="apresentacao" className="scroll-mt-4 bg-canvas pb-24 md:pb-32">
        <div className="mx-auto w-full max-w-[1720px] px-3 md:px-6">
          <Presentation />
          <p className="mt-4 text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
            Todos os números são parâmetros ilustrativos de um cenário simulado, não resultados reais de uma empresa.
          </p>
        </div>
      </section>

      {/* Benefícios e desafios */}
      <section id="beneficios" className="scroll-mt-20 border-t border-line bg-surface py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow index="02">Implementação da IA</Eyebrow>
              <MaskLines
                className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-6xl"
                lines={["Benefícios reais,", "desafios concretos."]}
              />
            </div>
            <Reveal className="lg:col-span-5" delay={0.1}>
              <p className="text-lg leading-relaxed text-muted">
                Adotar Inteligência Artificial é uma decisão estratégica. Os ganhos são relevantes, mas dependem de
                preparo, dados de qualidade e acompanhamento constante.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20">
            <List title="Benefícios" tone="accent" items={BENEFITS} />
            <List title="Desafios" tone="muted" items={CHALLENGES} />
          </div>
        </div>
      </section>

      {/* Supervisão humana */}
      <section className="bg-canvas py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow index="03">Supervisão humana</Eyebrow>
            <MaskLines
              className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink md:text-6xl"
              lines={["A IA apoia.", <span key="x" className="text-muted">As pessoas decidem.</span>]}
            />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
                A Inteligência Artificial atua como ferramenta de apoio aos profissionais. Ela analisa dados, sugere
                caminhos e emite alertas — mas não elimina completamente a necessidade de intervenção humana. Interpretar
                contextos, validar sugestões e assumir responsabilidades continuam sendo papéis das equipes.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {[
                { Icon: Scale, t: "Interpretação", d: "Contexto e bom senso nas decisões." },
                { Icon: ClipboardCheck, t: "Validação", d: "Sugestões revisadas antes da execução." },
                { Icon: UserCheck, t: "Responsabilidade", d: "Decisões assumidas por profissionais." },
              ].map(({ Icon, t, d }, i) => (
                <Reveal key={t} delay={i * 0.08}>
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
                  <p className="mt-3 font-display text-lg font-medium text-ink">{t}</p>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <CineImage id={PHOTO.controlEngineer} alt="Profissional supervisionando painéis de monitoramento" className="aspect-[4/5] w-full" sizes="40vw" />
          </div>
        </div>
      </section>

      <CTABand
        photo={PHOTO.roboticLab}
        title={["Pronto para levar", "inteligência à sua operação?"]}
        text="Avaliamos a maturidade dos seus processos e dados para indicar onde a Inteligência Artificial pode gerar valor — com implantação gradual e supervisão humana."
      />
    </>
  );
}

function List({
  title,
  tone,
  items,
}: {
  title: string;
  tone: "accent" | "muted";
  items: { Icon: typeof ShieldCheck; t: string; d: string }[];
}) {
  return (
    <div>
      <div className="flex items-center justify-between border-b-2 border-ink pb-4">
        <h3 className="font-display text-2xl font-medium text-ink">{title}</h3>
        <span className="font-mono text-xs text-muted">0{items.length}</span>
      </div>
      <ul>
        {items.map(({ Icon, t, d }, i) => (
          <Reveal key={t} delay={i * 0.05}>
            <li className="grid grid-cols-[auto_1fr] gap-5 border-b border-line-strong py-6">
              <span
                className={
                  tone === "accent"
                    ? "flex h-10 w-10 items-center justify-center rounded-full bg-signal-500/12 text-accent"
                    : "flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-muted"
                }
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-display text-lg font-medium text-ink">{t}</p>
                <p className="mt-1 leading-relaxed text-muted">{d}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
