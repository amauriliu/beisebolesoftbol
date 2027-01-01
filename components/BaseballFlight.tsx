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
      const cycle = (scroll / (viewport * 2.35)) % 1;
      const x = 108 - cycle * 132;
      const arc = 0.5 - Math.cos(cycle * Math.PI) / 2;
      const y = 13 + arc * 59;
      const edgeFade = Math.min(1, cycle * 9, (1 - cycle) * 9);
      ball.style.transform = `translate3d(${x}vw, ${y}vh, 0)`;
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
      <div ref={ballRef} className="baseball-flight__track">
        <svg className="baseball-flight__ball" viewBox="0 0 80 80" role="presentation">
          <defs>
            <radialGradient id="baseball-leather" cx="32%" cy="25%" r="78%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="72%" stopColor="#e9e8e1" />
              <stop offset="100%" stopColor="#aaa9a2" />
            </radialGradient>
            <filter id="baseball-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="1" dy="3" stdDeviation="2.5" floodColor="#071522" floodOpacity=".3" />
            </filter>
          </defs>
          <g filter="url(#baseball-shadow)">
            <circle cx="40" cy="40" r="34" fill="url(#baseball-leather)" stroke="#c8c7c0" strokeWidth="1.2" />
            <path d="M18 13 C3 29 5 51 20 67 M62 13 C77 29 75 51 60 67" fill="none" stroke="#a72e36" strokeWidth="2.5" />
            <path d="M14 21l7 2 M10 29l8 2 M9 38l8 1 M11 47l8-1 M15 56l7-3 M66 21l-7 2 M70 29l-8 2 M71 38l-8 1 M69 47l-8-1 M65 56l-7-3" fill="none" stroke="#a72e36" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M18 13 C3 29 5 51 20 67 M62 13 C77 29 75 51 60 67" fill="none" stroke="#f8f4eb" strokeWidth=".8" strokeDasharray="1 4" />
          </g>
        </svg>
      </div>
    </div>
  );
}
