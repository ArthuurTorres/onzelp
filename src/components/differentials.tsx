import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { differentials } from "@/content/site";
import { CheckIcon } from "@/components/icons";

const contrasts = [
  "Em vez de subir campanha no primeiro dia",
  "Em vez de inflar relatório com alcance",
  "Em vez de sumir até o fechamento do mês",
  "Em vez de esconder erro atrás de jargão",
];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative border-y border-line bg-ink-raised/45 py-20 md:py-28"
      aria-labelledby="differentials-title"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Diferenciais</p>
              <h2
                id="differentials-title"
                className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-fg"
              >
                O que sustenta
                <span className="text-muted"> a parceria.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
                Não são promessas de resultado. São escolhas de método que definem
                como o trabalho acontece no dia a dia.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {differentials.map((item, index) => (
              <Reveal key={item.title} delay={index * 65}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex size-8 items-center justify-center rounded-full border border-brand/35 bg-brand/15 text-brand-light">
                          <CheckIcon size={15} />
                        </span>
                        <span className="font-mono text-[0.6875rem] text-muted-dim">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-base font-medium tracking-[-0.015em] text-fg">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-line/70 pt-3.5 font-mono text-[0.6875rem] text-muted-dim">
                      {contrasts[index]}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
