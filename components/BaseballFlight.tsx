"use client";

import { useEffect, useRef } from "react";

export default function BaseballFlight() {
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ball = ballRef.current;
    if (!ball || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const viewport = window.innerHeight || 1;
      const scroll = window.scrollY || 0;

      // A bola cruza a tela ao longo da rolagem, repetindo o percurso
      // em páginas longas sem ficar presa sobre os controles.
      const cycle = (scroll / (viewport * 2.35)) % 1;
      const x = 108 - cycle * 132;
      const arc = 0.5 - Math.cos(cycle * Math.PI) / 2;
      const y = 13 + arc * 59;
      const edgeFade = Math.min(1, cycle * 9, (1 - cycle) * 9);

      ball.style.transform = `translate3d(${x}vw, ${y}vh, 0) rotate(-12deg)`;
      ball.style.opacity = String(Math.max(0, edgeFade) * 0.94);
    };

    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="baseball-flight" aria-hidden="true">
      <div ref={ballRef} className="baseball-flight__ball" />
    </div>
  );
}
