import { Reveal } from "@/components/reveal";
import { LeadForm } from "@/components/lead-form";
import { LogoMark } from "@/components/logo";
import { Parallax } from "@/components/parallax";
import { SpotlightCard } from "@/components/spotlight-card";

const nextSteps = [
  {
    code: "01",
    title: "Leitura do contexto enviado",
    detail: "Avaliamos segmento, oferta e objetivo antes de marcar qualquer conversa.",
  },
  {
    code: "02",
    title: "Diagnóstico antes de proposta",
    detail: "Conversa objetiva para mapear gargalos e verificar encaixe real.",
  },
  {
    code: "03",
    title: "Escopo claro e sem promessa vazia",
    detail: "Você sai sabendo o que faz sentido priorizar — com ou sem contratação.",
  },
];

const guarantees = [
  "Sem spam ou lista fria",
  "Escopo transparente",
  "Sem promessa de faturamento",
];

export function ContactSection() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden py-20 md:py-28"
      aria-labelledby="contact-title"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px onze-hairline" />
        <Parallax
          distance={50}
          className="absolute top-0 left-1/2 h-[460px] w-[860px] -translate-x-1/2"
        >
          <div className="h-full w-full rounded-full bg-brand/14 blur-[130px]" />
        </Parallax>
      </div>

      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <LogoMark className="h-9 w-auto" animated />
                <p className="eyebrow">Próximo passo</p>
              </div>

              <h2
                id="contact-title"
                className="mt-5 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-fg"
              >
                Seu próximo nível começa
                <span className="block text-muted">com uma estratégia melhor.</span>
              </h2>

              <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
                Vamos entender o momento do seu negócio e identificar oportunidades
                para evoluir sua aquisição de clientes.
              </p>

              {/* Vertical Post-Submit Timeline */}
              <div className="mt-9 rounded-2xl border border-line bg-surface/45 p-5 sm:p-6">
                <p className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                  O que acontece depois do envio
                </p>

                <ol className="relative mt-4 space-y-5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 bottom-3 left-[13px] w-px bg-gradient-to-b from-brand/60 via-line-strong to-transparent"
                  />
                  {nextSteps.map((step) => (
                    <li key={step.code} className="relative flex items-start gap-3.5 pl-0">
                      <span className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-ink font-mono text-[0.625rem] font-semibold text-brand-light">
                        {step.code}
                      </span>
                      <div className="pt-0.5">
                        <p className="text-[0.8125rem] font-medium text-fg">{step.title}</p>
                        <p className="mt-1 text-[0.75rem] leading-relaxed text-muted">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Compact Trust Pills */}
              <ul className="mt-5 flex flex-wrap gap-2">
                {guarantees.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-raised/80 px-3 py-1.5 text-[0.6875rem] text-muted"
                  >
                    <span aria-hidden="true" className="size-1 rounded-full bg-brand-light" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <SpotlightCard
              active
              className="border-line-strong/80 bg-gradient-to-b from-surface/90 to-ink-raised/95 p-1.5 shadow-[0_32px_90px_-38px_rgba(124,58,237,0.42)]"
              spotlightColor="rgba(168, 85, 247, 0.14)"
            >
              <div id="formulario">
                <LeadForm />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
