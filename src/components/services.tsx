"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { ArrowUpRight } from "@/components/icons";
import { services, type Service } from "@/content/site";

type Filter = "todas" | "midia" | "estrategia";

const SERVICE_GROUP: Record<string, "midia" | "estrategia"> = {
  midia: "midia",
  otimizacao: "midia",
  conversao: "midia",
  aquisicao: "estrategia",
  campanhas: "estrategia",
  dados: "estrategia",
};

function ServiceVisual({ id }: { id: Service["id"] }) {
  switch (id) {
    case "midia":
      return (
        <div
          aria-hidden="true"
          className="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-line/80 bg-ink/70 p-3"
        >
          {[
            { label: "Google Ads", sub: "Demanda ativa" },
            { label: "Meta Ads", sub: "Descoberta" },
            { label: "Rastreamento", sub: "Eventos limpos" },
          ].map((col, idx) => (
            <div
              key={col.label}
              className="rounded-lg border border-line/70 bg-surface/60 px-3 py-2.5"
            >
              <span className="font-mono text-[0.625rem] text-brand-light">0{idx + 1}</span>
              <p className="mt-1 text-xs font-medium text-fg">{col.label}</p>
              <p className="mt-0.5 text-[0.6875rem] text-muted-dim">{col.sub}</p>
            </div>
          ))}
        </div>
      );

    case "aquisicao":
      return (
        <div aria-hidden="true" className="mt-5 flex items-center gap-1.5">
          {[42, 74, 100].map((w, i) => (
            <div key={w} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-brand-light"
                style={{ width: `${w}%`, opacity: 0.55 + i * 0.2 }}
              />
            </div>
          ))}
        </div>
      );

    case "campanhas":
      return (
        <div aria-hidden="true" className="mt-5 grid grid-cols-3 gap-1.5 font-mono text-[0.625rem]">
          {["Hipótese", "Teste", "Leitura"].map((step, i) => (
            <span
              key={step}
              className={`rounded-md border px-2 py-1 text-center ${
                i === 1
                  ? "border-brand/40 bg-brand/15 text-brand-light"
                  : "border-line bg-ink/60 text-muted-dim"
              }`}
            >
              {step}
            </span>
          ))}
        </div>
      );

    case "otimizacao":
      return (
        <svg aria-hidden="true" viewBox="0 0 180 34" className="mt-5 h-8 w-full">
          <path
            d="M 4 26 L 34 22 L 62 24 L 94 14 L 128 16 L 176 6"
            fill="none"
            stroke="#a855f7"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="94" cy="14" r="3" fill="#c4a2fb" />
          <circle cx="176" cy="6" r="3.5" fill="#fafafc" stroke="#a855f7" strokeWidth="1.5" />
        </svg>
      );

    case "dados":
      return (
        <div aria-hidden="true" className="mt-5 flex h-8 items-end gap-1.5">
          {[32, 54, 44, 72, 64, 92].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-brand/35 to-brand-light/80"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      );

    case "conversao":
      return (
        <div aria-hidden="true" className="mt-5 flex items-center gap-2 font-mono text-[0.625rem] text-muted-dim">
          <span className="rounded border border-line bg-ink/60 px-2 py-1">Clique</span>
          <span className="h-px flex-1 bg-gradient-to-r from-line via-brand-bright/60 to-line" />
          <span className="rounded border border-line bg-ink/60 px-2 py-1">Página</span>
          <span className="h-px flex-1 bg-gradient-to-r from-line via-brand-bright/60 to-line" />
          <span className="rounded border border-brand/40 bg-brand/15 px-2 py-1 text-brand-light">
            Contato
          </span>
        </div>
      );

    default:
      return null;
  }
}

export function Services() {
  const [filter, setFilter] = useState<Filter>("todas");

  const visibleServices =
    filter === "todas"
      ? services
      : services.filter((s) => SERVICE_GROUP[s.id] === filter);

  return (
    <section id="servicos" className="relative py-20 md:py-28" aria-labelledby="services-title">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">O que fazemos</p>
              <h2
                id="services-title"
                className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-fg"
              >
                Seis frentes que sustentam
                <span className="text-muted"> a aquisição.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-sm text-[0.875rem] leading-relaxed text-muted lg:text-right">
                Cada frente pode ser contratada dentro de um escopo combinado. O
                diagnóstico define o que faz sentido para o seu momento — e o que não
                faz.
              </p>

              {/* Filter pills */}
              <div
                role="tablist"
                aria-label="Filtrar frentes de atuação"
                className="inline-flex rounded-full border border-line bg-ink-raised p-1"
              >
                {(
                  [
                    { id: "todas", label: "Todas (6)" },
                    { id: "midia", label: "Mídia & Conversão" },
                    { id: "estrategia", label: "Estratégia & Dados" },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                        active
                          ? "bg-brand text-white"
                          : "text-muted hover:text-fg"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bento Grid with Spotlight */}
        <div className="mt-10 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const featured = filter === "todas" && index === 0;
            const globalIndex = services.findIndex((s) => s.id === service.id);

            return (
              <Reveal
                key={service.id}
                delay={index * 45}
                className={featured ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <SpotlightCard
                  active={featured}
                  className={`h-full ${featured ? "border-brand/30" : ""}`}
                >
                  <article className={`flex h-full flex-col justify-between p-6 ${featured ? "lg:p-8" : ""}`}>
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-mono text-[0.6875rem] tracking-wider text-muted-dim">
                          {String(globalIndex + 1).padStart(2, "0")}
                        </span>
                        {featured ? (
                          <span className="rounded-full border border-brand/35 bg-brand/15 px-2.5 py-1 font-mono text-[0.625rem] font-medium tracking-wider text-brand-light uppercase">
                            Frente principal
                          </span>
                        ) : (
                          <span className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-dim uppercase">
                            {SERVICE_GROUP[service.id] === "midia" ? "Execução" : "Inteligência"}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-5 font-display font-medium tracking-[-0.025em] text-fg ${
                          featured ? "text-2xl lg:text-3xl" : "text-lg"
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`mt-3 leading-relaxed text-muted ${
                          featured ? "max-w-xl text-[0.9375rem]" : "text-[0.8125rem]"
                        }`}
                      >
                        {service.summary}
                      </p>

                      <ServiceVisual id={service.id} />
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line/70 pt-4">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="rounded-full border border-line bg-ink/60 px-2.5 py-1 text-[0.6875rem] text-muted"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}

          <Reveal delay={240}>
            <a
              href="#contato"
              className="group relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/18 via-brand/6 to-surface/60 p-6 transition-[border-color,transform] duration-250 hover:border-brand/60 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright"
            >
              <div>
                <span className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                  Escopo sob medida
                </span>
                <p className="mt-3 font-display text-lg leading-snug font-medium tracking-[-0.02em] text-fg">
                  Não sabe qual frente começa primeiro?
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                  O diagnóstico responde isso antes de qualquer contratação.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-brand-light">
                Solicitar diagnóstico
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
