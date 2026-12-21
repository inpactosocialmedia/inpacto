"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const items = [
  ["01", "Estratégias personalizadas", "Cada marca exige uma leitura própria. Construímos caminhos sob medida para seus objetivos."],
  ["02", "Decisões orientadas por dados", "Análises consistentes transformam métricas em direção, prioridade e melhor performance."],
  ["03", "Criatividade com propósito", "Criamos ideias que chamam atenção e trabalham para fortalecer a percepção da marca."],
  ["04", "Foco em crescimento", "Tudo é pensado para gerar avanço real: mais relevância, conversão e oportunidade."],
];

export function Differentials() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".difference-row", {
        x: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".differences", start: "top 78%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section differential" ref={ref}>
      <div className="container">
        <SectionHeading eyebrow="Nossa abordagem" title="Por que a INPACTO?" />
        <div className="differences">
          {items.map(([number, title, text]) => (
            <article className="difference-row" key={title}>
              <span className="difference-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
