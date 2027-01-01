"use client";

import { useEffect, useRef } from "react";

export default function BaseballFlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ball = ballRef.current;
    const message = messageRef.current;
    if (!section || !ball || !message) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const viewportWidth = window.innerWidth || 1;
      const scrollDistance = Math.max(1, rect.height - viewportHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollDistance));

      // O arquivo tem 16 quadros em uma única linha.
      const spriteFrame = Math.min(15, Math.max(0, Math.round(progress * 15)));
      ball.style.backgroundPosition = `${(spriteFrame / 15) * 100}% 50%`;

      // A bola começa embaixo e sobe enquanto a página desce.
      const ballWidth = ball.offsetWidth || Math.min(480, viewportWidth * 0.42);
      const ballHeight = ball.offsetHeight || ballWidth * 2;
      const x = -ballWidth * 0.5 + (viewportWidth + ballWidth) * progress;
      const centerY = viewportHeight * (0.76 - progress * 0.56);
      const y = centerY - ballHeight * 0.5;
      const rotation = -140 + progress * 620;

      ball.style.opacity = String(Math.min(1, progress * 7, (1 - progress) * 7));
      ball.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`;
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
      <div
        ref={ballRef}
        className="baseball-flight-section__ball"
        role="presentation"
        aria-hidden="true"
      />
    </section>
  );
}
