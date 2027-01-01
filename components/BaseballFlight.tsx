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

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) {
      ball.style.display = "none";
      message.style.clipPath = "inset(0)";
      return;
    }

    let frame = 0;
    let disposed = false;

    // A posição é calculada diretamente a partir da rolagem: sem animação
    // independente ou inércia, portanto a bola para junto com a página.
    const render = () => {
      frame = 0;
      if (disposed) return;

      const rect = section.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const travel = Math.max(1, rect.height - viewportHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      const ballWidth = ball.getBoundingClientRect().width || Math.min(160, viewportWidth * 0.12);

      const startX = -ballWidth * 0.9;
      const endX = viewportWidth + ballWidth * 0.15;
      const x = startX + (endX - startX) * progress;
      const startY = viewportHeight * 0.12;
      const endY = viewportHeight * 0.68;
      const y = startY + (endY - startY) * progress;
      const rotation = -140 + progress * 620;
      const scale = 0.82 + Math.sin(progress * Math.PI) * 0.2;

      ball.style.opacity = String(
        Math.min(1, progress * 7, (1 - progress) * 7)
      );
      ball.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`;
      message.style.clipPath = `inset(0 ${(1 - Math.min(1, progress * 1.9)) * 100}% 0 0)`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionPreference.addEventListener("change", schedule);

    return () => {
      disposed = true;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionPreference.removeEventListener("change", schedule);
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
        <img
          ref={ballRef}
          className="baseball-flight-section__ball"
          src="/assets/animacao/ball_allstars.png"
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      </div>
    </section>
  );
}
