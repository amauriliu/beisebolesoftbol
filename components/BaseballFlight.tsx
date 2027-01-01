"use client";

import { useEffect, useRef } from "react";

export default function BaseballFlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const ballRef = useRef<HTMLImageElement>(null);
  const messageRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ball = ballRef.current;
    const message = messageRef.current;
    if (!section || !ball || !message) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const scrollDistance = Math.max(1, rect.height - viewportHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollDistance));

      if (reduceMotion) {
        // Acessibilidade: manter a bola visível, mas sem movimento automático.
        ball.style.opacity = "1";
        ball.style.transform = "translate3d(8vw, 18vh, 0)";
        message.style.clipPath = "inset(0)";
        return;
      }

      const viewportWidth = window.innerWidth || 1;
      const ballWidth = ball.offsetWidth || Math.min(160, viewportWidth * 0.12);
      const x = -ballWidth + (viewportWidth + ballWidth * 0.15) * progress;
      const y = viewportHeight * (0.12 + progress * 0.56);
      const rotation = -140 + progress * 620;
      const scale = 0.82 + Math.sin(progress * Math.PI) * 0.2;

      ball.style.opacity = String(Math.min(1, progress * 7, (1 - progress) * 7));
      ball.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`;
      message.style.clipPath = `inset(0 ${(1 - Math.min(1, progress * 1.9)) * 100}% 0 0)`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="baseball-flight-section" aria-label="O seu time está aqui">
      <div className="baseball-flight-section__inner">
        <div className="baseball-flight-section__copy">
          <span className="baseball-flight-section__eyebrow">Faça parte do jogo</span>
          <h2 ref={messageRef}>O seu time está aqui!</h2>
          <p>Encontre sua equipe no diretório ou ajude a ampliar o mapa do beisebol e softbol no Brasil.</p>
        </div>
      </div>
      <img
        ref={ballRef}
        className="baseball-flight-section__ball"
        src="/assets/animacao/ball_allstars.png"
        alt=""
        aria-hidden="true"
        draggable={false}
      />
    </section>
  );
}
