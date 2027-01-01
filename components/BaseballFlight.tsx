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
    if (reduceMotion) {
      ball.style.display = "none";
      message.style.clipPath = "inset(0 0 0 0)";
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      // A animação ocupa todo o trecho em que a seção atravessa a janela.
      const progress = Math.max(0, Math.min(1, (viewport - rect.top) / (rect.height + viewport)));
      const x = -16 + progress * 116;
      const y = -14 + progress * 96;
      const rotation = progress * 1080;

      ball.style.opacity = String(Math.max(0, Math.min(1, progress * 8, (1 - progress) * 8)));
      ball.style.transform = `translate3d(${x}vw, ${y}vh, 0) rotate(${rotation}deg)`;
      message.style.clipPath = `inset(0 ${(1 - Math.min(1, progress * 1.8)) * 100}% 0 0)`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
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
        <img
          ref={ballRef}
          className="baseball-flight-section__ball"
          src="/assets/animacao/ball_allstars.png"
          alt=""
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
