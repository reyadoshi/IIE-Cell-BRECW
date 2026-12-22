"use client";

import { useEffect, useRef } from "react";

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  accent?: string;
  ink?: string;
  duration?: number;
}

/**
 * Horizontal ink + cobalt/terracotta sweep reveal when entering the viewport.
 */
export function RevealText({
  children,
  className = "",
  accent = "#2563EB",
  ink = "#0D0D0C",
  duration = 760,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (played || !entries.some((e) => e.isIntersecting)) return;
        played = true;
        observer.disconnect();

        const soft = `color-mix(in srgb, ${accent} 32%, #F7F5F0)`;
        el.style.color = "transparent";
        el.style.webkitTextFillColor = "transparent";
        el.style.backgroundImage = `linear-gradient(100deg, ${ink} 0%, ${ink} 36%, ${accent} 47%, ${soft} 60%, transparent 100%)`;
        el.style.backgroundSize = "300% 100%";
        el.style.backgroundRepeat = "no-repeat";
        el.style.backgroundClip = "text";
        el.style.webkitBackgroundClip = "text";

        const anim = el.animate(
          [
            { opacity: 0, backgroundPosition: "100% 0%", offset: 0 },
            { opacity: 1, backgroundPosition: "100% 0%", offset: 0.14 },
            { opacity: 1, backgroundPosition: "0% 0%", offset: 1 },
          ],
          {
            duration,
            easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
            fill: "both",
          }
        );

        anim.onfinish = () => {
          el.style.color = "";
          el.style.webkitTextFillColor = "";
          el.style.backgroundImage = "";
          el.style.backgroundSize = "";
          el.style.backgroundRepeat = "";
          el.style.backgroundClip = "";
          el.style.webkitBackgroundClip = "";
        };
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [accent, ink, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
