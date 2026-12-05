"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export default function HeroMotion({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const mobile = window.matchMedia("(max-width: 700px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!mobile.matches || reduced.matches) {
        stage.style.removeProperty("--cad-shift");
        stage.style.removeProperty("--code-shift");
        stage.style.removeProperty("--pcb-shift");
        return;
      }
      const rect = stage.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const offset = (progress - 0.5) * 18;
      stage.style.setProperty("--cad-shift", `${offset * -0.55}px`);
      stage.style.setProperty("--code-shift", `${offset * 0.35}px`);
      stage.style.setProperty("--pcb-shift", `${offset * -0.25}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mobile.addEventListener("change", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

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
  return <aside className="hero-stage" aria-label="Project assets: mechanical CAD, PCB layout and Python backend code" onPointerMove={move} onPointerLeave={reset} ref={stageRef}>{children}</aside>;
}
