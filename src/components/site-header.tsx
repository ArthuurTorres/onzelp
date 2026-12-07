"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ArrowUpRight } from "@/components/icons";
import { track } from "@/lib/analytics";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHash, setActiveHash] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className="fixed inset-x-0 top-0 z-40 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300 data-[scrolled=true]:border-line data-[scrolled=true]:bg-ink/85 data-[scrolled=true]:backdrop-blur-xl"
    >
      {/* Reading progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-brand via-brand-bright to-brand-light transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[76px]">
        <a
          href="#topo"
          aria-label="ONZE — ir para o início"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-bright"
        >
          <Logo markClassName="h-7" animated />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-line/70 bg-surface/55 p-1 backdrop-blur-md md:flex"
        >
          {nav.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                  isActive
                    ? "bg-white/[0.08] text-fg"
                    : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contato"
            onClick={() => track("contact_cta_click", { location: "header" })}
            className="group hidden h-10 items-center gap-2 rounded-full bg-fg px-5 text-[0.8125rem] font-semibold text-ink transition-[background-color,color,transform] duration-200 hover:bg-brand hover:text-white active:scale-[0.98] md:inline-flex"
          >
            Solicitar diagnóstico
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
