"use client";

import type { ReactNode, PointerEvent } from "react";

export default function HeroMotion({ children }: { children: ReactNode }) {
  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty("--rx", `${(0.5 - (event.clientY - rect.top) / rect.height) * 8}deg`);
    stage.style.setProperty("--ry", `${((event.clientX - rect.left) / rect.width - 0.5) * 10}deg`);
  }
  function reset(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }
  return <aside className="hero-stage" aria-label="Project assets: mechanical CAD, PCB layout and Python backend code" onPointerMove={move} onPointerLeave={reset}>{children}</aside>;
}
