"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { resultMetrics } from "@/content/site";
import { ArrowUpRight, SignalIcon } from "@/components/icons";

const metricAudits = [
  {
    question: "Onde cada real está sendo alocado e qual canal responde melhor?",
    alert: "Concentração excessiva em campanhas que gastam sem gerar demanda real.",
    action: "Redistribuição semanal de verba para frentes com maior eficiência marginal.",
  },
  {
    question: "Quanto custa colocar um potencial cliente qualificado na mesa?",
    alert: "Custo por lead aparentemente baixo, mas formado por contatos sem perfil.",
    action: "Refinamento de segmentação, palavras negativas e filtro de mensagem no anúncio.",
  },
  {
    question: "Onde a jornada entre o clique e o contato está perdendo pessoas?",
    alert: "Alto volume de cliques qualificados sem avanço no formulário ou atendimento.",
    action: "Revisão da promessa da página, velocidade de carregamento e redução de atrito.",
  },
  {
    question: "Os contatos gerados avançam de fato na conversa comercial?",
    alert: "Time de vendas ocupado com curiosos fora do perfil ideal de compra.",
    action: "Cruzamento entre origem da campanha e feedback comercial para recalibrar o leilão.",
  },
];

export function Results() {
  const [selectedMetric, setSelectedMetric] = useState(0);
  const activeAudit = metricAudits[selectedMetric] ?? metricAudits[0]!;
  const activeMetric = resultMetrics[selectedMetric] ?? resultMetrics[0]!;

  return (
    <section id="resultados" className="relative py-20 md:py-28" aria-labelledby="results-title">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:gap-14">
          <Reveal>
            <div>
              <p className="eyebrow">Como medimos</p>
              <h2
                id="results-title"
                className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-fg"
              >
                Resultado só é resultado
                <span className="text-muted"> quando é verificável.</span>
              </h2>
              <p className="mt-6 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
                Esta página não exibe número de cliente, print de painel ou
                depoimento. Estudos de caso e provas sociais entram aqui apenas com
                autorização formal e dados conferidos pela própria conta de anúncio.
              </p>

              {/* Interactive Metric Inspector */}
              <ul className="mt-9 space-y-2.5" aria-label="Métricas acompanhadas pela ONZE">
                {resultMetrics.map((metric, index) => {
                  const isSelected = index === selectedMetric;
                  return (
                    <li key={metric.label}>
                      <button
                        type="button"
                        onClick={() => setSelectedMetric(index)}
                        aria-pressed={isSelected}
                        className={`group w-full cursor-pointer rounded-xl border px-5 py-4 text-left transition-[border-color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                          isSelected
                            ? "border-brand/45 bg-surface"
                            : "border-line bg-ink-raised/70 hover:border-line-strong hover:bg-surface/60"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="flex items-center gap-2.5 text-[0.875rem] font-medium text-fg">
                            <span className="font-mono text-[0.6875rem] text-brand-light">
                              0{index + 1}
                            </span>
                            {metric.label}
                          </span>
                          <SignalIcon
                            size={14}
                            className={`shrink-0 transition-colors ${
                              isSelected ? "text-brand-light" : "text-muted-dim"
                            }`}
                          />
                        </div>
                        <p className="mt-1.5 text-[0.75rem] leading-relaxed text-muted">
                          {metric.description}
                        </p>
                        <div className="mt-3 h-px w-full overflow-hidden rounded-full bg-line">
                          <span
                            aria-hidden="true"
                            className="metric-bar block h-full rounded-full bg-gradient-to-r from-brand/60 to-brand-bright/85"
                            style={{ animationDelay: `${index * 160}ms` }}
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Contextual Audit Card */}
              <div
                className="mt-4 rounded-xl border border-brand/25 bg-brand/[0.06] p-4 sm:p-5"
                role="region"
                aria-live="polite"
                aria-label={`Auditoria da métrica ${activeMetric.label}`}
              >
                <p className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                  Leitura ONZE · {activeMetric.label}
                </p>
                <p className="mt-1.5 text-[0.8125rem] font-medium text-fg">
                  {activeAudit.question}
                </p>
                <div className="mt-3 grid gap-3 border-t border-line/70 pt-3 sm:grid-cols-2">
                  <div>
                    <span className="block font-mono text-[0.625rem] tracking-[0.12em] text-muted-dim uppercase">
                      Sinal de alerta
                    </span>
                    <p className="mt-1 text-[0.75rem] leading-relaxed text-muted">
                      {activeAudit.alert}
                    </p>
                  </div>
                  <div>
                    <span className="block font-mono text-[0.625rem] tracking-[0.12em] text-brand-light uppercase">
                      Ação aplicada
                    </span>
                    <p className="mt-1 text-[0.75rem] leading-relaxed text-fg/90">
                      {activeAudit.action}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Authorized Case Studies Blueprint */}
          <Reveal delay={100}>
            <SpotlightCard className="flex h-full flex-col justify-between p-7 md:p-9">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="eyebrow">Estudos de caso</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink/80 px-2.5 py-1 font-mono text-[0.625rem] tracking-wide text-muted-dim">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-light/70" />
                      aguardando dados
                    </span>
                  </div>

                  <p className="mt-6 font-display text-2xl leading-snug font-medium tracking-[-0.03em] text-fg">
                    Espaço reservado para
                    <br />
                    <span className="text-muted">casos reais autorizados.</span>
                  </p>

                  <p className="mt-4 max-w-md text-[0.8125rem] leading-relaxed text-muted">
                    A estrutura abaixo já está pronta no código. Cada caso aceita
                    cliente, segmento, desafio, abordagem e resultado — e só aparece
                    na página quando esses dados existirem.
                  </p>

                  <div className="mt-7 space-y-2.5">
                    {[
                      { label: "Cliente e segmento", hint: "Identificação autorizada" },
                      { label: "Desafio inicial", hint: "Cenário encontrado no diagnóstico" },
                      { label: "Abordagem aplicada", hint: "Canais, estrutura e hipóteses" },
                      { label: "Resultado verificado", hint: "Conferido direto na conta de mídia" },
                    ].map((item, index) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-line bg-ink/45 px-4 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[0.625rem] text-brand-light/80">
                            0{index + 1}
                          </span>
                          <span className="text-[0.8125rem] font-medium text-fg/90">
                            {item.label}
                          </span>
                        </div>
                        <span className="hidden text-[0.6875rem] text-muted-dim sm:inline">
                          {item.hint}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-5">
                  <p className="text-[0.75rem] leading-relaxed text-muted-dim">
                    A estrutura está pronta para receber estudos de caso e evidências
                    verificadas quando os dados forem autorizados.
                  </p>
                  <a
                    href="#contato"
                    className="group mt-4 inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-semibold text-brand-light"
                  >
                    Falar sobre o seu cenário
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
