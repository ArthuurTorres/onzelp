"use client";

import { useState } from "react";
import { SpotlightCard } from "@/components/spotlight-card";

type ScenarioId = "b2b" | "escala" | "reestruturacao";

type StageId = "verba" | "google" | "meta" | "leilao" | "dados" | "oportunidade";

type StageNode = {
  id: StageId;
  shortLabel: string;
  label: string;
  layer: "Entrada" | "Canal" | "Otimização" | "Saída";
  x: number;
  y: number;
  detail: string;
  onzeAction: string;
  signals: string[];
};

type Scenario = {
  id: ScenarioId;
  label: string;
  tagline: string;
  defaultStage: StageId;
  activeStages: StageId[];
  activePaths: string[];
  allocation: { label: string; share: number }[];
  objective: string;
};

const STAGES: StageNode[] = [
  {
    id: "verba",
    shortLabel: "Orçamento",
    label: "Alocação de Orçamento",
    layer: "Entrada",
    x: 92,
    y: 170,
    detail:
      "A verba é distribuída por objetivo comercial, canal e maturidade do funil — nunca espalhada sem critério.",
    onzeAction:
      "Definimos teto de teste, reserva de escala e critérios objetivos antes de publicar a primeira campanha.",
    signals: ["Meta de aquisição", "Capacidade comercial", "Teto de teste"],
  },
  {
    id: "google",
    shortLabel: "Google Ads",
    label: "Google Ads · Demanda ativa",
    layer: "Canal",
    x: 256,
    y: 88,
    detail:
      "Captura quem já está procurando pela solução em Search, Shopping e YouTube com leitura de intenção real.",
    onzeAction:
      "Estruturamos correspondência de termos, negativação contínua e lances orientados à qualidade do contato.",
    signals: ["Intenção de busca", "Share de impressão", "Termos qualificados"],
  },
  {
    id: "meta",
    shortLabel: "Meta Ads",
    label: "Meta Ads · Geração de demanda",
    layer: "Canal",
    x: 256,
    y: 252,
    detail:
      "Alcança decisores e públicos qualificados em Instagram e Facebook com testes estruturados de oferta e criativo.",
    onzeAction:
      "Organizamos criativos por hipótese, controle de frequência e públicos que conversam com o perfil ideal.",
    signals: ["Retenção criativa", "Frequência saudável", "Custo por conversa"],
  },
  {
    id: "leilao",
    shortLabel: "Leilão & Criativo",
    label: "Estratégia de Leilão & Criativo",
    layer: "Otimização",
    x: 564,
    y: 88,
    detail:
      "Lances, segmentação e mensagens competem em leilão em tempo real. Pequenos desvios drenam verba rápido.",
    onzeAction:
      "Ajustamos lances, pausamos combinações improdutivas e escalamos apenas o que sustenta margem.",
    signals: ["CPA / CPL alvo", "Fadiga de anúncio", "Eficiência de leilão"],
  },
  {
    id: "dados",
    shortLabel: "Dados & Rastreio",
    label: "Rastreamento & Leitura de Dados",
    layer: "Otimização",
    x: 564,
    y: 252,
    detail:
      "Sem rastreamento limpo entre clique, página e atendimento, a conta otimiza no escuro para métricas rasas.",
    onzeAction:
      "Auditamos eventos, origem dos contatos e gargalos da página para retroalimentar o algoritmo com sinal real.",
    signals: ["Eventos validados", "Atribuição por origem", "Taxa de conversão"],
  },
  {
    id: "oportunidade",
    shortLabel: "Oportunidade",
    label: "Oportunidade Real de Negócio",
    layer: "Saída",
    x: 728,
    y: 170,
    detail:
      "O objetivo final não é clique barato: é demanda qualificada chegando no comercial com contexto e previsibilidade.",
    onzeAction:
      "Fechamos o ciclo com o time de vendas para saber quais campanhas geram conversa real e fechar mais negócios.",
    signals: ["Lead qualificado", "Avanço comercial", "Ciclo contínuo"],
  },
];

const CORE = { x: 410, y: 170 };

const PATHS: { id: string; from: StageId | "core"; to: StageId | "core"; d: string; dur: number; delay: number }[] = [
  { id: "verba-google", from: "verba", to: "google", d: "M 132 152 C 174 128 194 98 216 92", dur: 2.3, delay: 0.0 },
  { id: "verba-meta", from: "verba", to: "meta", d: "M 132 188 C 174 212 194 242 216 248", dur: 2.5, delay: 0.4 },
  { id: "google-core", from: "google", to: "core", d: "M 296 96 C 340 108 360 138 378 156", dur: 1.9, delay: 0.2 },
  { id: "meta-core", from: "meta", to: "core", d: "M 296 244 C 340 232 360 202 378 184", dur: 2.0, delay: 0.6 },
  { id: "core-leilao", from: "core", to: "leilao", d: "M 442 156 C 466 136 486 108 524 96", dur: 1.8, delay: 0.3 },
  { id: "core-dados", from: "core", to: "dados", d: "M 442 184 C 466 204 486 232 524 244", dur: 2.1, delay: 0.8 },
  { id: "leilao-oportunidade", from: "leilao", to: "oportunidade", d: "M 604 92 C 636 102 656 130 688 152", dur: 2.2, delay: 0.5 },
  { id: "dados-oportunidade", from: "dados", to: "oportunidade", d: "M 604 248 C 636 238 656 210 688 188", dur: 2.4, delay: 1.0 },
];

const SCENARIOS: Scenario[] = [
  {
    id: "b2b",
    label: "Captação B2B",
    tagline: "Alta intenção + qualificação comercial",
    defaultStage: "google",
    activeStages: ["verba", "google", "dados", "oportunidade"],
    activePaths: ["verba-google", "google-core", "core-dados", "dados-oportunidade"],
    allocation: [
      { label: "Captura de intenção (Search)", share: 55 },
      { label: "Remarketing & autoridade (Meta)", share: 25 },
      { label: "Testes de página e oferta", share: 20 },
    ],
    objective:
      "Priorizar buscas de fundo de funil, rastrear a origem de cada reunião e filtrar curiosos antes do comercial.",
  },
  {
    id: "escala",
    label: "Escala Full-Funnel",
    tagline: "Crescimento previsível em dois canais",
    defaultStage: "meta",
    activeStages: ["verba", "google", "meta", "leilao", "oportunidade"],
    activePaths: [
      "verba-google",
      "verba-meta",
      "google-core",
      "meta-core",
      "core-leilao",
      "leilao-oportunidade",
    ],
    allocation: [
      { label: "Geração de demanda (Meta)", share: 45 },
      { label: "Captura de demanda (Google)", share: 35 },
      { label: "Rotina de criativos e lances", share: 20 },
    ],
    objective:
      "Combinar descoberta com captura de demanda, controlando frequência e escalando somente conjuntos validados.",
  },
  {
    id: "reestruturacao",
    label: "Reestruturação",
    tagline: "Corte de desperdício + dados limpos",
    defaultStage: "dados",
    activeStages: ["verba", "leilao", "dados", "oportunidade"],
    activePaths: ["verba-google", "verba-meta", "core-leilao", "core-dados", "dados-oportunidade"],
    allocation: [
      { label: "Auditoria e rastreamento", share: 40 },
      { label: "Saneamento de campanhas", share: 35 },
      { label: "Otimização de conversão", share: 25 },
    ],
    objective:
      "Estancar verba drenada por segmentação ampla, corrigir eventos de conversão e reconstruir a conta com método.",
  },
];

export function AcquisitionField() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("b2b");
  const [selectedStageId, setSelectedStageId] = useState<StageId>("google");
  const [interacted, setInteracted] = useState(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]!;
  const stage = STAGES.find((s) => s.id === selectedStageId) ?? STAGES[1]!;

  function handleSelectScenario(next: Scenario) {
    setInteracted(true);
    setScenarioId(next.id);
    setSelectedStageId(next.defaultStage);
  }

  return (
    <SpotlightCard
      className="border-line-strong/70 bg-ink-raised/90 shadow-[0_32px_90px_-36px_rgba(124,58,237,0.38)] backdrop-blur-md"
      spotlightColor="rgba(168, 85, 247, 0.13)"
    >
      {/* Top command bar */}
      <div className="flex flex-col gap-3 border-b border-line px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="anim-pulse absolute inline-flex h-full w-full rounded-full bg-brand-bright opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-light" />
          </span>
          <span className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted uppercase">
            Arquitetura de Aquisição
          </span>
          <span className="hidden text-xs text-muted-dim md:inline">
            · {scenario.tagline}
          </span>
        </div>

        {/* Scenario switcher (21st.dev segmented control) */}
        <div
          role="tablist"
          aria-label="Cenários de operação ONZE"
          className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-ink/80 p-1"
        >
          {SCENARIOS.map((item) => {
            const isCurrent = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => handleSelectScenario(item)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[0.75rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                  isCurrent
                    ? "bg-brand text-white shadow-[0_8px_22px_-8px_rgba(124,58,237,0.9)]"
                    : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive split canvas */}
      <div className="grid lg:grid-cols-[1.32fr_0.68fr]">
        {/* Left: Live Architecture SVG */}
        <div className="relative overflow-hidden border-b border-line p-4 sm:p-6 lg:border-r lg:border-b-0">
          <div
            aria-hidden="true"
            className="onze-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_25%,transparent_85%)]"
          />

          <svg
            viewBox="0 0 820 340"
            preserveAspectRatio="xMidYMid meet"
            className="relative z-10 h-auto w-full overflow-visible"
            aria-label="Diagrama interativo da arquitetura de aquisição da ONZE"
            role="group"
          >
            <defs>
              <linearGradient id="onze-hero-mark" x1="8" y1="0" x2="56" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c4a2fb" />
                <stop offset="50%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#5b21b6" />
              </linearGradient>
              <radialGradient id="hero-core-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.32" />
                <stop offset="65%" stopColor="#7c3aed" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#c4a2fb" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Column labels */}
            <g fill="#8f8f99" fontSize="10" letterSpacing="1.4" fontFamily="var(--font-mono)">
              <text x="92" y="28" textAnchor="middle">ENTRADA</text>
              <text x="256" y="28" textAnchor="middle">CANAIS</text>
              <text x="410" y="28" textAnchor="middle">MÉTODO ONZE</text>
              <text x="564" y="28" textAnchor="middle">OTIMIZAÇÃO</text>
              <text x="728" y="28" textAnchor="middle">SAÍDA</text>
            </g>

            {/* Core Aura */}
            <circle cx={CORE.x} cy={CORE.y} r="94" fill="url(#hero-core-aura)" className="core-glow" />

            {/* Connection Paths */}
            {PATHS.map((p) => {
              const inScenario = scenario.activePaths.includes(p.id);
              const touchesSelected = p.from === selectedStageId || p.to === selectedStageId;
              const isHighlighted = inScenario || touchesSelected;
              return (
                <g key={p.id}>
                  <path id={`hero-path-${p.id}`} d={p.d} fill="none" stroke="none" />
                  <path
                    d={p.d}
                    fill="none"
                    stroke={touchesSelected ? "url(#beam-grad)" : isHighlighted ? "#a855f7" : "rgba(255,255,255,0.12)"}
                    strokeWidth={touchesSelected ? 2 : isHighlighted ? 1.35 : 1}
                    opacity={touchesSelected ? 0.95 : isHighlighted ? 0.55 : 0.45}
                    className={`field-path${interacted && touchesSelected ? " active-path" : ""}`}
                  />
                  {isHighlighted && (
                    <circle r={touchesSelected ? 3 : 2.2} fill="#c4a2fb" opacity={0.95}>
                      <animateMotion
                        dur={`${p.dur}s`}
                        repeatCount="indefinite"
                        begin={`${p.delay}s`}
                        calcMode="linear"
                      >
                        <mpath href={`#hero-path-${p.id}`} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Central ONZE Nucleus */}
            <g transform={`translate(${CORE.x}, ${CORE.y})`}>
              <ellipse
                rx="58"
                ry="22"
                fill="none"
                stroke="#c4a2fb"
                strokeWidth="0.9"
                strokeDasharray="3 8"
                opacity="0.45"
                className="orbital-ring"
              />
              <ellipse
                rx="44"
                ry="16"
                fill="none"
                stroke="#a855f7"
                strokeWidth="0.7"
                strokeDasharray="2 9"
                opacity="0.3"
                className="orbital-ring-2"
              />
              <circle r="34" fill="#101015" stroke="rgba(196,162,251,0.32)" strokeWidth="1.2" />
              <g transform="scale(0.5) translate(-32, -44)">
                <rect width="64" height="88" rx="32" fill="url(#onze-hero-mark)" />
                <rect x="18" y="13" width="28" height="62" rx="14" fill="#08080b" />
                <circle cx="32" cy="44" r="7" fill="#c4a2fb" />
              </g>
              <text
                x="0"
                y="54"
                textAnchor="middle"
                fill="#c4a2fb"
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.6"
                fontFamily="var(--font-mono)"
              >
                ONZE
              </text>
            </g>

            {/* Interactive Stage Nodes */}
            {STAGES.map((node) => {
              const isSelected = node.id === selectedStageId;
              const isInScenario = scenario.activeStages.includes(node.id);
              const w = 114;
              const h = 48;

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x - w / 2}, ${node.y - h / 2})`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.label}: ${node.detail}`}
                  onClick={() => {
                    setInteracted(true);
                    setSelectedStageId(node.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setInteracted(true);
                      setSelectedStageId(node.id);
                    }
                  }}
                  style={{ cursor: "pointer", outline: "none" }}
                >
                  <rect
                    width={w}
                    height={h}
                    rx="12"
                    fill={isSelected ? "#191922" : "#101015"}
                    stroke={
                      isSelected
                        ? "#c4a2fb"
                        : isInScenario
                          ? "rgba(168, 85, 247, 0.45)"
                          : "rgba(255, 255, 255, 0.1)"
                    }
                    strokeWidth={isSelected ? 1.5 : 1}
                    style={{ transition: "fill 200ms, stroke 200ms" }}
                  />
                  <circle
                    cx="14"
                    cy="24"
                    r="3.5"
                    fill={isSelected ? "#c4a2fb" : isInScenario ? "#a855f7" : "#8f8f99"}
                  />
                  <text
                    x="25"
                    y="21"
                    fill={isSelected ? "#fafafc" : isInScenario ? "#e4e4e7" : "#a1a1aa"}
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="var(--font-display)"
                  >
                    {node.shortLabel}
                  </text>
                  <text
                    x="25"
                    y="35"
                    fill={isSelected ? "#c4a2fb" : "#8f8f99"}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    {node.layer.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick mobile / keyboard pills */}
          <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-3">
            <span className="font-mono text-[0.6875rem] text-muted-dim">
              Clique em qualquer estágio para inspecionar a atuação ONZE
            </span>
            <span className="font-mono text-[0.6875rem] text-brand-light">
              Estágio ativo: {stage.shortLabel}
            </span>
          </div>
        </div>

        {/* Right: Strategic Inspection Panel */}
        <div
          className="flex flex-col justify-between bg-ink/55 p-5 sm:p-6"
          role="region"
          aria-live="polite"
          aria-label={`Inspeção estratégica: ${stage.label}`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/35 bg-brand/12 px-2.5 py-0.5 font-mono text-[0.625rem] font-medium tracking-[0.12em] text-brand-light uppercase">
                {stage.layer}
              </span>
              <span className="font-mono text-[0.6875rem] text-muted-dim">
                {scenario.label}
              </span>
            </div>

            <h2 className="mt-3.5 font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              {stage.label}
            </h2>

            <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
              {stage.detail}
            </p>

            <div className="mt-4 rounded-xl border border-brand/25 bg-brand/[0.07] p-3.5">
              <p className="font-mono text-[0.625rem] tracking-[0.14em] text-brand-light uppercase">
                Decisão ONZE
              </p>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-fg/95">
                {stage.onzeAction}
              </p>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-dim uppercase">
                Sinais monitorados
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {stage.signals.map((sig) => (
                  <li
                    key={sig}
                    className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-[0.6875rem] text-muted"
                  >
                    {sig}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Conceptual Allocation Distribution */}
          <div className="mt-5 border-t border-line pt-4">
            <p className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-dim uppercase">
              Foco do cenário · {scenario.label}
            </p>
            <p className="mt-1 text-[0.75rem] leading-relaxed text-muted">
              {scenario.objective}
            </p>
            <div className="mt-3 space-y-2">
              {scenario.allocation.map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-[0.6875rem]">
                    <span className="text-muted">{row.label}</span>
                    <span className="font-mono text-brand-light tabular-nums">{row.share}%</span>
                  </div>
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand to-brand-light transition-[width] duration-300"
                      style={{ width: `${row.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
