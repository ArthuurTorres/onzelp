"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";

type Mode = "sem-direcao" | "com-onze";

const pains = [
  {
    id: "verba",
    title: "Verba sem retorno claro",
    symptom:
      "O anúncio roda, o extrato chega, mas ninguém sabe dizer o que aquele investimento trouxe em vendas ou em conversas.",
    onzeShift:
      "Cada campanha nasce vinculada a um evento real de negócio e rastreada da origem do clique até a conversa comercial.",
    signal: "Extrato sobe, previsibilidade não acompanha",
    outcome: "Clareza sobre quanto custa cada oportunidade real",
  },
  {
    id: "estrategia",
    title: "Campanha sem estratégia comercial",
    symptom:
      "O objetivo da campanha não conversa com a meta do negócio. Resultado: volume de cliques sem efeito na operação.",
    onzeShift:
      "Alinhamos oferta, margem e perfil de cliente antes de escolher canal, criativo e objetivo de leilão.",
    signal: "Muitos cliques, poucos contatos qualificados",
    outcome: "Mídia desenhada para responder à meta de venda",
  },
  {
    id: "oportunidades",
    title: "Oportunidades invisíveis",
    symptom:
      "Público, oferta e canal que poderiam performar melhor nunca foram testados — porque não há leitura para enxergar isso.",
    onzeShift:
      "Rodamos calendário estruturado de hipóteses para descobrir onde há demanda reprimida e margem para escalar.",
    signal: "Conta estagnada repetindo o mesmo anúncio",
    outcome: "Descoberta contínua de novas alavancas de aquisição",
  },
  {
    id: "acompanhamento",
    title: "Acompanhamento distante",
    symptom:
      "Relatório mensal chega tarde demais. Quando o dado aparece, o orçamento já foi consumido no que não funcionava.",
    onzeShift:
      "Rotina frequente de leitura e intervenção: cortamos desperdício cedo e ajustamos rota enquanto ainda há verba.",
    signal: "Decisões tomadas 30 dias depois do problema",
    outcome: "Ajuste contínuo orientado por sinais semanais",
  },
];

export function Positioning() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("com-onze");

  const current = pains[activeIndex] ?? pains[0]!;
  const isOnze = mode === "com-onze";

  return (
    <section id="posicionamento" className="relative py-20 md:py-28" aria-labelledby="positioning-title">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          {/* Sticky editorial column + live comparator */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">O problema real</p>
              <h2
                id="positioning-title"
                className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-fg"
              >
                Anúncio não é
                <span className="text-muted"> estratégia.</span>
              </h2>
              <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
                A maioria das contas não perde dinheiro por falta de plataforma ou de
                criativo. Perde por falta de direção: oferta desalinhada, público
                errado, decisão tomada no impulso.
              </p>

              {/* Interactive mode toggle */}
              <div className="mt-8">
                <div
                  role="tablist"
                  aria-label="Comparar operação no escuro com método ONZE"
                  className="inline-flex rounded-full border border-line bg-ink-raised p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isOnze}
                    onClick={() => setMode("sem-direcao")}
                    className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                      !isOnze ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    Operação no escuro
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOnze}
                    onClick={() => setMode("com-onze")}
                    className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                      isOnze
                        ? "bg-brand text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,0.85)]"
                        : "text-muted hover:text-fg"
                    }`}
                  >
                    Com método ONZE
                  </button>
                </div>

                {/* Live Diagnostic Preview Card */}
                <SpotlightCard
                  active={isOnze}
                  className="mt-4 p-5 sm:p-6"
                  spotlightColor={isOnze ? "rgba(168, 85, 247, 0.16)" : "rgba(255, 255, 255, 0.06)"}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-dim uppercase">
                      {isOnze ? "O que muda com a ONZE" : "Sintoma recorrente"} · 0{activeIndex + 1}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[0.625rem] uppercase ${
                        isOnze
                          ? "border border-brand/35 bg-brand/15 text-brand-light"
                          : "border border-line bg-ink/80 text-muted"
                      }`}
                    >
                      {isOnze ? "Direção ativa" : "Sem critério"}
                    </span>
                  </div>

                  <p className="mt-3 font-display text-lg leading-snug font-medium tracking-[-0.02em] text-fg">
                    {isOnze
                      ? "De operador de anúncios para parceiro de aquisição."
                      : current.title}
                  </p>

                  <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-muted">
                    {isOnze ? current.onzeShift : current.symptom}
                  </p>

                  <div className="mt-4 flex items-center gap-2.5 border-t border-line pt-3.5 text-[0.75rem]">
                    <span
                      aria-hidden="true"
                      className={`size-1.5 shrink-0 rounded-full ${
                        isOnze ? "bg-brand-light" : "bg-muted-dim"
                      }`}
                    />
                    <span className={isOnze ? "text-brand-light" : "text-muted"}>
                      {isOnze ? current.outcome : current.signal}
                    </span>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </Reveal>

          {/* Interactive Diagnostic Cards List */}
          <div className="space-y-3">
            {pains.map((pain, index) => {
              const selected = index === activeIndex;
              return (
                <Reveal key={pain.id} delay={index * 60}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={selected}
                    className={`group w-full cursor-pointer rounded-2xl border p-5 text-left transition-[border-color,background-color] duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright sm:p-6 ${
                      selected
                        ? "border-brand/45 bg-surface shadow-[0_20px_50px_-34px_rgba(124,58,237,0.65)]"
                        : "border-line bg-surface/40 hover:border-line-strong hover:bg-surface/75"
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs transition-colors ${
                          selected
                            ? "border-brand/40 bg-brand/15 text-brand-light"
                            : "border-line bg-ink/70 text-muted-dim group-hover:text-fg"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-base font-medium tracking-[-0.02em] text-fg sm:text-lg">
                            {pain.title}
                          </h3>
                          <span
                            className={`hidden font-mono text-[0.625rem] tracking-[0.12em] uppercase sm:inline ${
                              selected ? "text-brand-light" : "text-muted-dim"
                            }`}
                          >
                            {selected ? "Selecionado" : "Inspecionar"}
                          </span>
                        </div>

                        <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
                          {pain.symptom}
                        </p>

                        <div
                          className={`mt-3.5 rounded-xl border px-3.5 py-2.5 text-[0.8125rem] leading-relaxed transition-colors ${
                            selected
                              ? "border-brand/30 bg-brand/[0.08] text-fg/90"
                              : "border-line/70 bg-ink/45 text-muted"
                          }`}
                        >
                          <span className="font-mono text-[0.625rem] tracking-[0.12em] text-brand-light uppercase">
                            Resposta ONZE:{" "}
                          </span>
                          {pain.onzeShift}
                        </div>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
