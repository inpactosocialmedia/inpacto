"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  ["01", "Estratégia", "Planejamento inteligente para posicionar marcas e alcançar o público certo."],
  ["02", "Criatividade", "Conteúdos que despertam atenção, criam conexão e fortalecem marcas."],
  ["03", "Performance", "Campanhas orientadas por dados, métricas e resultados."],
];

export function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
      gsap.from(".pillar", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".pillars", start: "top 82%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section about" id="sobre" ref={ref}>
      <div className="container">
        <SectionHeading
          eyebrow="Sobre a INPACTO"
          title="Não estamos aqui apenas para postar. Estamos aqui para gerar impacto."
        />
        <div className="about-intro" data-reveal>
          <p>
            Somos uma agência que une estratégia, criatividade e análise de dados para transformar
            negócios em marcas relevantes, desejadas e preparadas para crescer.
          </p>
        </div>
        <div className="pillars">
          {pillars.map(([number, title, text]) => (
            <article className="pillar" key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
