"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { steps } from "@/content/site";

const stepDetails = [
  {
    input: "Histórico de contas, oferta atual, ticket e capacidade comercial",
    focus: "Identificar gargalos reais, desperdícios invisíveis e potencial imediato",
    gate: "Só avançamos quando objetivo comercial e premissas estão claros",
  },
  {
    input: "Leitura do diagnóstico + metas de aquisição acordadas",
    focus: "Escolher canais prioritários, estrutura de campanhas e hipóteses de teste",
    gate: "Cada frente recebe critério de sucesso antes de investir o primeiro real",
  },
  {
    input: "Plano de mídia aprovado + acessos e rastreamento configurados",
    focus: "Publicação limpa, validação de eventos e acompanhamento diário inicial",
    gate: "Dados de origem e conversão conferidos ponta a ponta",
  },
  {
    input: "Leitura contínua de custo por oportunidade, página e feedback comercial",
    focus: "Cortar o que drena verba, testar novas hipóteses e escalar o que sustenta margem",
    gate: "Ciclo recorrente sem data de encerramento enquanto a parceria estiver ativa",
  },
];

export function Methodology() {
  const [active, setActive] = useState(0);
  const currentStep = steps[active] ?? steps[0]!;
  const currentDetail = stepDetails[active] ?? stepDetails[0]!;
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section
      id="metodologia"
      className="relative overflow-hidden border-y border-line bg-ink-raised/65 py-20 md:py-28"
      aria-labelledby="methodology-title"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="onze-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000,transparent_72%)]" />
      </div>

      <div className="shell">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Como trabalhamos</p>
              <h2
                id="methodology-title"
                className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-fg"
              >
                Um processo em quatro etapas,
                <span className="text-muted"> sem atalho.</span>
              </h2>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
                A sequência existe por um motivo: campanha sem diagnóstico repete
                erro, e otimização sem estratégia só acelera o desperdício.
              </p>
            </div>

            {/* Step controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActive((prev) => (prev === 0 ? steps.length - 1 : prev - 1))}
                aria-label="Etapa anterior"
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-line bg-ink/80 px-4 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright"
              >
                ← Anterior
              </button>
              <button
                type="button"
                onClick={() => setActive((prev) => (prev + 1) % steps.length)}
                aria-label="Próxima etapa"
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-brand/40 bg-brand/15 px-4 text-xs font-medium text-brand-light transition-colors hover:bg-brand/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright"
              >
                Próxima etapa →
              </button>
            </div>
          </div>
        </Reveal>

        {/* Progress rail */}
        <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand via-brand-bright to-brand-light transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Interactive 4-step grid */}
        <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const isActive = index === active;
            return (
              <li key={step.number} className="h-full">
                <Reveal delay={index * 65} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    className={`group relative flex h-full w-full cursor-pointer flex-col rounded-2xl border p-6 text-left transition-[border-color,background-color] duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                      isActive
                        ? "border-brand/50 bg-surface shadow-[0_24px_60px_-38px_rgba(124,58,237,0.75)]"
                        : "border-line bg-ink/85 hover:border-line-strong hover:bg-surface/60"
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <span
                        className={`font-display text-4xl leading-none font-semibold tracking-[-0.05em] transition-colors ${
                          isActive
                            ? "text-brand-light"
                            : "text-white/30 group-hover:text-white/55"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`font-mono text-[0.625rem] tracking-[0.12em] uppercase ${
                          isActive ? "text-brand-light" : "text-muted-dim"
                        }`}
                      >
                        {isActive ? "Etapa ativa" : `0${index + 1} / 04`}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-lg font-medium tracking-[-0.02em] text-fg">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.8125rem] leading-relaxed text-muted">
                      {step.description}
                    </p>

                    <p className="mt-6 border-t border-line pt-4 text-[0.6875rem] leading-relaxed tracking-wide text-muted-dim">
                      <span className="block font-mono text-[0.625rem] tracking-[0.12em] uppercase">
                        Entrega
                      </span>
                      <span className={`mt-1 block ${isActive ? "text-fg/90" : "text-muted"}`}>
                        {step.deliverable}
                      </span>
                    </p>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* Active Step Playbook Inspector */}
        <Reveal delay={100}>
          <SpotlightCard
            active
            className="mt-4 border-brand/30 bg-ink/85 p-6 md:p-7"
            role="region"
            aria-live="polite"
            aria-label={`Detalhes da etapa ${currentStep.number}: ${currentStep.title}`}
          >
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                  {currentStep.number} · O que entra
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-fg/90">
                  {currentDetail.input}
                </p>
              </div>
              <div className="border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                <p className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                  O que acontece na prática
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-fg/90">
                  {currentDetail.focus}
                </p>
              </div>
              <div className="border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                <p className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                  Critério de passagem
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-fg/90">
                  {currentDetail.gate}
                </p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={130}>
          <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted-dim">
            O ciclo de otimização não tem data de encerramento enquanto a parceria
            estiver ativa. A frequência de análise é definida no escopo.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
