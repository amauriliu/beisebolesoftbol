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

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const update = () => {
      animationFrame = 0;

      if (reducedMotion.matches) {
        ball.style.opacity = "0";
        ball.style.transform = "none";
        message.style.clipPath = "none";
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const viewportWidth = window.innerWidth || 1;
      const scrollDistance = Math.max(1, rect.height - viewportHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollDistance));

      // A arte original é um sprite horizontal com exatamente 16 quadros.
      // O fundo mostra somente um quadro por vez; o movimento da página
      // escolhe o quadro, sem animação independente ou atraso.
      const spriteFrame = Math.round(progress * 15);
      ball.style.backgroundPosition = `${(spriteFrame / 15) * 100}% 50%`;

      // A bola cruza da esquerda para a direita e sobe em um arco suave.
      // Como tudo depende de progress, a trajetória é naturalmente reversível.
      const ballWidth = ball.offsetWidth || Math.min(400, viewportWidth * 0.8);
      const ballHeight = ball.offsetHeight || ballWidth * 2;
      const x = -ballWidth / 2 + (viewportWidth + ballWidth) * progress;
      const arc = Math.sin(Math.PI * progress) * viewportHeight * 0.055;
      const centerY = viewportHeight * (0.78 - 0.52 * progress) - arc;
      const y = centerY - ballHeight / 2;
      const rotation = -120 + progress * 540;

      const fade = Math.min(1, progress * 6, (1 - progress) * 6);
      ball.style.opacity = String(Math.max(0, fade));
      ball.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`;

      // Mantém a revelação do título vinculada ao mesmo progresso do scroll.
      const reveal = Math.min(1, progress * 1.9);
      message.style.clipPath = `inset(0 ${(1 - reveal) * 100}% 0 0)`;
    };

    const schedule = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="baseball-flight-section"
      aria-label="O seu time está aqui"
    >
      <div className="baseball-flight-section__inner">
        <div className="baseball-flight-section__copy">
          <span className="baseball-flight-section__eyebrow">Faça parte do jogo</span>
          <h2 ref={messageRef}>O seu time está aqui!</h2>
          <p>
            Encontre sua equipe no diretório ou ajude a ampliar o mapa do beisebol e softbol no Brasil.
          </p>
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
