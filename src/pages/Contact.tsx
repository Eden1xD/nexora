import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, MapPin, Minus, Plus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, MaskLines, Reveal, EASE } from "@/components/ui";
import { SOLUTIONS } from "@/data/content";
import { PHOTO } from "@/data/media";
import { cn } from "@/utils/cn";

type Form = { name: string; company: string; email: string; phone: string; interest: string; message: string; consent: boolean };
const EMPTY: Form = { name: "", company: "", email: "", phone: "", interest: "", message: "", consent: false };

const FAQ = [
  { q: "A Nexora atende operações de diferentes portes?", a: "Sim. As soluções são dimensionadas a partir de um diagnóstico da operação, considerando volume, perfil dos produtos e nível de maturidade dos processos." },
  { q: "É possível contratar apenas uma das soluções?", a: "Sim. Cada solução pode ser contratada de forma independente, embora os melhores resultados apareçam quando as etapas estão integradas." },
  { q: "Como a Inteligência Artificial é aplicada nas operações?", a: "Como ferramenta de apoio: em previsões de demanda, sugestões de endereçamento e rotas e identificação de inconsistências. As decisões finais permanecem com as equipes." },
  { q: "Quanto tempo leva a implantação?", a: "Depende do escopo e da integração com os sistemas existentes. O cronograma é definido em conjunto após a fase de diagnóstico." },
];

export default function Contact() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 3) err.name = "Informe seu nome completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = "Informe um e-mail válido.";
    if (!form.interest) err.interest = "Selecione um assunto.";
    if (form.message.trim().length < 10) err.message = "Conte um pouco mais sobre sua necessidade.";
    if (!form.consent) err.consent = "É necessário concordar para continuar.";
    setErrors(err);
    if (Object.keys(err).length === 0) setSent(true);
  };

  return (
    <>
      <PageHero
        index="07"
        label="Contato"
        photo={PHOTO.dockRedTruck}
        lines={["Vamos conversar", <span key="b" className="text-white/50">sobre a sua operação.</span>]}
        text="Conte sobre seus desafios de armazenagem, estoque ou distribuição. Nossa equipe retorna com os próximos passos."
        scrollTarget="formulario"
      />

      <section id="formulario" className="bg-canvas py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="01">Canais</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-medium leading-tight text-ink md:text-4xl">Atendimento consultivo, do primeiro contato à implantação.</h2>
            <dl className="mt-10 border-t border-line">
              {[
                { t: "Novos projetos", d: "Diagnóstico e proposta para a sua operação." },
                { t: "Operações em andamento", d: "Suporte às equipes e acompanhamento de indicadores." },
                { t: "Parcerias e fornecedores", d: "Transportadores, tecnologia e serviços." },
              ].map((c) => (
                <div key={c.t} className="border-b border-line py-5">
                  <dt className="font-display text-lg font-medium text-ink">{c.t}</dt>
                  <dd className="mt-1 text-[0.95rem] text-muted">{c.d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 space-y-3 text-[0.95rem] text-ink-soft">
              <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-accent" strokeWidth={1.5} /> São Paulo · SP — Brasil</p>
              <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-accent" strokeWidth={1.5} /> Segunda a sexta, das 8h às 18h</p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="border border-line bg-surface p-8 md:p-12"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-signal-500 text-navy-950">
                    <Check className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-8 font-display text-3xl font-medium text-ink">Obrigado, {form.name.split(" ")[0]}.</h3>
                  <p className="mt-4 max-w-lg text-lg text-muted">
                    Sua mensagem sobre <strong className="font-medium text-ink">{form.interest.toLowerCase()}</strong> foi registrada.
                  </p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Ambiente demonstrativo: nenhuma informação foi enviada ou armazenada.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(EMPTY);
                      setSent(false);
                    }}
                    className="mt-10 inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
                  >
                    Enviar nova mensagem
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  <Field label="Nome completo *" error={errors.name}>
                    <input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={inputCls(!!errors.name)} />
                  </Field>
                  <Field label="Empresa">
                    <input value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" className={inputCls(false)} />
                  </Field>
                  <Field label="E-mail corporativo *" error={errors.email}>
                    <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" className={inputCls(!!errors.email)} />
                  </Field>
                  <Field label="Telefone">
                    <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" className={inputCls(false)} />
                  </Field>
                  <Field label="Assunto *" error={errors.interest} full>
                    <select value={form.interest} onChange={(e) => set("interest", e.target.value)} className={cn(inputCls(!!errors.interest), "cursor-pointer bg-transparent")}>
                      <option value="" className="text-navy-950">Selecione</option>
                      {SOLUTIONS.map((s) => (
                        <option key={s.id} value={s.title} className="text-navy-950">{s.title}</option>
                      ))}
                      <option value="Inteligência Artificial na logística" className="text-navy-950">Inteligência Artificial na logística</option>
                      <option value="Outro assunto" className="text-navy-950">Outro assunto</option>
                    </select>
                  </Field>
                  <Field label="Mensagem *" error={errors.message} full>
                    <textarea rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} className={cn(inputCls(!!errors.message), "resize-none")} />
                  </Field>
                  <div className="sm:col-span-2">
                    <label className="mt-4 flex cursor-pointer items-start gap-3 text-[0.9rem] text-muted">
                      <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-[#17bfae]" />
                      Concordo com o uso dos dados informados exclusivamente para retorno deste contato.
                    </label>
                    {errors.consent && <p className="mt-2 text-sm text-red-500">{errors.consent}</p>}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">* Campos obrigatórios</p>
                    <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-signal-500 py-4 pl-7 pr-6 text-sm font-semibold text-navy-950 transition-colors hover:bg-signal-400">
                      Enviar mensagem
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="02">Perguntas frequentes</Eyebrow>
            <MaskLines className="mt-6 font-display text-4xl font-medium leading-[1.05] text-ink md:text-5xl" lines={["Antes de", "conversarmos."]} />
          </div>
          <div className="border-t border-line-strong lg:col-span-7 lg:col-start-6">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="border-b border-line-strong">
                  <button
                    type="button"
                    onClick={() => setFaq(faq === i ? null : i)}
                    aria-expanded={faq === i}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-lg font-medium text-ink md:text-xl">{f.q}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink">
                      {faq === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {faq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                        <p className="max-w-2xl pb-7 leading-relaxed text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const inputCls = (err: boolean) =>
  cn(
    "w-full border-0 border-b bg-transparent px-0 py-3 text-[1.02rem] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent",
    err ? "border-red-500" : "border-line-strong"
  );

function Field({ label, error, full, children }: { label: string; error?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={cn("block pt-5", full && "sm:col-span-2")}>
      <span className="eyebrow text-muted">{label}</span>
      {children}
      <span className={cn("block min-h-5 pt-1 text-sm text-red-500", !error && "invisible")}>{error ?? "."}</span>
    </label>
  );
}
