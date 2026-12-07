"use client";

import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { AcquisitionField } from "@/components/acquisition-field";
import { Parallax } from "@/components/parallax";
import { track } from "@/lib/analytics";

const highlights = [
  {
    code: "01",
    label: "Estratégia antes da verba",
    meta: "Oferta, margem e canal definidos antes de anunciar",
  },
  {
    code: "02",
    label: "Leitura de dados com contexto",
    meta: "Decisões sobre custo por oportunidade e qualidade",
  },
  {
    code: "03",
    label: "Rotina de acompanhamento",
    meta: "Ajustes contínuos sem esperar o fim do mês",
  },
];

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24"
      aria-labelledby="hero-title"
    >
      {/* Atmospheric backdrop — Godly / 21st.dev depth with ONZE palette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Parallax distance={64} className="absolute inset-0">
          <div className="onze-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_58%_at_50%_0%,#000_12%,transparent_76%)]" />
        </Parallax>
        <Parallax distance={36} className="absolute inset-x-0 top-0 h-[680px]">
          <div className="onze-glow absolute inset-0 opacity-95" />
        </Parallax>
        <div className="absolute top-0 left-1/2 h-px w-[82%] -translate-x-1/2 overflow-hidden bg-gradient-to-r from-transparent via-white/15 to-transparent">
          <div className="beam-x h-full w-1/3 bg-gradient-to-r from-transparent via-brand-light to-transparent" />
        </div>
        <div className="onze-grain opacity-25" />
      </div>

      <div className="shell">
        {/* Editorial Hero Header */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="anim-fade inline-flex items-center gap-2.5 rounded-full border border-line-strong/80 bg-surface/70 py-1.5 pr-4 pl-1.5 text-[0.6875rem] font-medium tracking-[0.12em] text-muted uppercase backdrop-blur-md">
            <span className="rounded-full bg-brand/25 px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold text-brand-light">
              ONZE
            </span>
            Tráfego pago · Marketing de performance
          </p>

          <h1
            id="hero-title"
            className="anim-rise mt-7 font-display text-[clamp(2.35rem,6vw,4.5rem)] leading-[0.99] font-semibold tracking-[-0.045em] text-fg"
            style={{ animationDelay: "70ms" }}
          >
            Tráfego pago com estratégia.
            <span className="mt-1.5 block bg-gradient-to-b from-fg/95 via-brand-light/90 to-muted bg-clip-text text-transparent">
              Crescimento com direção.
            </span>
          </h1>

          <p
            className="anim-rise mx-auto mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-muted sm:text-[1.0625rem]"
            style={{ animationDelay: "150ms" }}
          >
            A ONZE conecta estratégia, mídia e análise de dados para transformar
            investimento em campanhas mais inteligentes e oportunidades reais de
            negócio — com clareza sobre o que cada real está comprando.
          </p>

          <div
            className="anim-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "220ms" }}
          >
            <a
              href="#contato"
              onClick={() => track("hero_cta_click", { location: "hero" })}
              className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 text-sm font-semibold text-white shadow-[0_18px_44px_-14px_rgba(124,58,237,0.85)] transition-[background-color,transform] duration-200 hover:bg-brand-strong active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright sm:w-auto"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative">Quero escalar meu negócio</span>
              <ArrowUpRight
                size={16}
                className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="#metodologia"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line-strong/80 bg-surface/60 px-7 text-sm font-medium text-fg backdrop-blur-md transition-[border-color,background-color,transform] duration-200 hover:border-brand/50 hover:bg-surface active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright sm:w-auto"
            >
              Conhecer nossa estratégia
              <ArrowDown size={15} className="text-muted" />
            </a>
          </div>
        </div>

        {/* Interactive Acquisition Command Canvas */}
        <div className="anim-rise mt-12 md:mt-16" style={{ animationDelay: "280ms" }}>
          <Parallax distance={-18}>
            <AcquisitionField />
          </Parallax>
        </div>

        {/* Pillars Strip */}
        <ul
          className="anim-rise mt-8 grid gap-3 sm:grid-cols-3"
          style={{ animationDelay: "340ms" }}
        >
          {highlights.map((item) => (
            <li
              key={item.code}
              className="flex items-start gap-3.5 rounded-xl border border-line bg-surface/45 px-4 py-3.5"
            >
              <span className="font-mono text-[0.6875rem] font-semibold text-brand-light">
                {item.code}
              </span>
              <div>
                <p className="text-[0.8125rem] font-medium text-fg">{item.label}</p>
                <p className="mt-0.5 text-[0.75rem] leading-snug text-muted">{item.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
