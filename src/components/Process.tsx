"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  ["01", "Diagnóstico", "Entendemos o negócio, o público e os objetivos."],
  ["02", "Estratégia", "Desenvolvemos um planejamento personalizado."],
  ["03", "Execução", "Colocamos as estratégias em prática."],
  ["04", "Otimização", "Analisamos os resultados e buscamos melhorias contínuas."],
];

export function Process() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".process-step", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".process-grid", start: "top 82%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section process" ref={ref}>
      <div className="container">
        <SectionHeading eyebrow="Como trabalhamos" title="Do planejamento à performance." />
        <div className="process-grid">
          {steps.map(([number, title, text]) => (
            <article className="process-step" key={title}>
              <span>{number}</span>
              <div className="process-line" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
