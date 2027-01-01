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
      ball.style.opacity = "1";
      ball.style.transform = "translate3d(0,0,0) rotate(0deg)";
      message.style.clipPath = "inset(0 0 0 0)";
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, (vh * 0.82 - rect.top) / (rect.height + vh * 0.18)));
      const x = -9 + progress * 118;
      const arc = Math.sin(progress * Math.PI);
      const y = 56 - arc * 43;
      ball.style.opacity = String(Math.min(1, progress * 7, (1 - progress) * 7));
      ball.style.transform = `translate3d(${x}vw, ${y}px, 0) rotate(${progress * 900}deg)`;
      message.style.clipPath = `inset(0 ${(1 - progress) * 100}% 0 0)`;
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
        <span className="baseball-flight-section__eyebrow">Faça parte do jogo</span>
        <h2 ref={messageRef}>O seu time está aqui!</h2>
        <p>Encontre sua equipe no diretório ou ajude a ampliar o mapa do beisebol e softbol no Brasil.</p>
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
