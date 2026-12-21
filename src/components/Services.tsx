"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ChartNoAxesCombined, MousePointer2, PenTool } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: PenTool,
    number: "01",
    title: "Social Media",
    items: ["Gestão de redes sociais", "Planejamento estratégico", "Criação de conteúdo", "Identidade visual para redes", "Calendário editorial", "Posicionamento digital"],
  },
  {
    icon: MousePointer2,
    number: "02",
    title: "Gestão de tráfego pago",
    items: ["Meta Ads", "Google Ads", "Campanhas de conversão", "Captação de leads", "Remarketing", "Otimização de campanhas"],
  },
  {
    icon: ChartNoAxesCombined,
    number: "03",
    title: "Estratégia digital",
    items: ["Planejamento de marketing", "Análise de concorrência", "Posicionamento de marca", "Estratégias de crescimento"],
  },
];

export function Services() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 82%" },
      });
      gsap.to(".services-glow", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section services" id="servicos" ref={ref}>
      <div className="services-glow" aria-hidden="true" />
      <div className="container">
        <SectionHeading eyebrow="O que fazemos" title="Estratégia que move. Resultados que impactam." light />
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-top">
                  <span>{service.number}</span>
                  <Icon size={27} strokeWidth={1.5} />
                </div>
                <h3>{service.title}</h3>
                <ul>
                  {service.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a href="#contato" aria-label={`Saiba mais sobre ${service.title}`}>
                  Saiba mais <ArrowUpRight size={18} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
