"use client";

import { useEffect } from "react";

/** One floating tooltip for every server-rendered chart on the page. */
export function ChartTooltip() {
  useEffect(() => {
    const tip = document.createElement("div");
    tip.className = "dw-tooltip";
    tip.setAttribute("role", "status");
    document.body.appendChild(tip);
    let current: Element | null = null;

    const show = (el: Element, x: number, y: number) => {
      const text = el.getAttribute("data-tip") ?? "";
      if (el !== current) {
        current?.classList.remove("is-active");
        el.classList.add("is-active");
        current = el;
        const [first, ...rest] = text.split("\n");
        tip.replaceChildren();
        const b = document.createElement("strong");
        b.textContent = first;
        tip.appendChild(b);
        for (const line of rest) {
          const d = document.createElement("div");
          d.textContent = line;
          tip.appendChild(d);
        }
      }
      tip.style.opacity = "1";
      const r = tip.getBoundingClientRect();
      const left = Math.min(window.innerWidth - r.width - 8, Math.max(8, x + 14));
      const top = y - r.height - 14 < 8 ? y + 18 : y - r.height - 14;
      tip.style.transform = `translate(${left}px, ${top}px)`;
    };
    const hide = () => {
      current?.classList.remove("is-active");
      current = null;
      tip.style.opacity = "0";
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(".dw-chart [data-tip], .dw-stats [data-tip]");
      if (el) show(el, e.clientX, e.clientY);
      else if (current) hide();
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerdown", onMove);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onMove);
      window.removeEventListener("scroll", hide);
      tip.remove();
    };
  }, []);
  return null;
}
