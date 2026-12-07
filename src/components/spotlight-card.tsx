"use client";

import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { useRef } from "react";

type SpotlightCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  spotlightColor?: string;
  active?: boolean;
};

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(168, 85, 247, 0.14)",
  active = false,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      data-active={active ? "true" : "false"}
      style={{ "--spot-color": spotlightColor } as React.CSSProperties}
      className={`spotlight-surface group/spot relative overflow-hidden rounded-2xl border border-line bg-surface/75 transition-[border-color,background-color] duration-300 hover:border-line-strong hover:bg-surface data-[active=true]:border-brand/45 data-[active=true]:bg-surface ${className}`}
      {...rest}
    >
      <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
