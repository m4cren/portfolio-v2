"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const groups: [string, number][] = [
  [".sectionhead, .cap-head, .study-head", 0],
  [".featured > .featuretext, .featured > .art", 0],
  [".workgrid > .workcard, .cap-cards > .cap-card, .toolgrid > div", 65],
  [".experience, .overview > div, .contact > div, .contact > .btn", 0],
  [".casehero > h1, .casehero > .label, .casehero > h2, .casehero > p, .casehero > .tags", 45],
  [".caseart, .metrics, .discipline, .ai-copy, .ai-flow, .ai-note, .architecture", 0],
  [".workflow > .step, .docs > .doc, .software-interface-grid > .software-interface-card", 65],
  [".cap-top > .label, .cap-top > h1, .cap-top > p, .cap-top > .cap-index", 45],
  [".study-grid > .study-card, .service-grid > .service-detail", 65],
  [".cap-proof, .detail-body > div, .detail-meta > div", 0],
];

export default function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const targets = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;
    // Wait for the newly navigated route to commit before querying its markup.
    const frame = requestAnimationFrame(() => {
      groups.forEach(([selector, stagger]) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
          if (targets.has(element)) return;
          targets.add(element);
          element.classList.add("scroll-reveal", index % 2 ? "from-right" : "from-left");
          element.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * stagger}ms`);
          const rect = element.getBoundingClientRect();
          if (rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight) element.classList.add("in-view");
        });
      });
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("in-view", entry.isIntersecting));
      }, { threshold: 0 });
      document.documentElement.classList.add("scroll-reveal-ready");
      targets.forEach(element => observer?.observe(element));
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.documentElement.classList.remove("scroll-reveal-ready");
      targets.forEach(element => {
        element.classList.remove("scroll-reveal", "from-left", "from-right", "in-view");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);
  return null;
}
