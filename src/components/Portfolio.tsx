"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "Sistema de marca",
    category: "Identidade visual",
    description: "Construção visual para presença consistente em todos os pontos de contato.",
    image: "/projects/brand-system.svg",
    className: "project-wide",
  },
  {
    name: "Campanha digital",
    category: "Social & conteúdo",
    description: "Direção criativa aplicada a uma linguagem editorial contemporânea.",
    image: "/projects/campaign.svg",
    className: "project-tall",
  },
  {
    name: "Performance criativa",
    category: "Tráfego pago",
    description: "Composição estratégica de peças pensadas para comunicação e conversão.",
    image: "/projects/performance.svg",
    className: "project-square",
  },
];

export function Portfolio() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 70,
        opacity: 0,
        duration: 1,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: { trigger: ".projects-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section portfolio" id="projetos" ref={ref}>
      <div className="container">
        <SectionHeading eyebrow="Projetos" title="Ideias que ganham vida. Marcas que ganham espaço." />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.className}`} key={project.name}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={`Projeto demonstrativo: ${project.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="project-meta">
                <p>{project.category}</p>
                <h3>{project.name}</h3>
                <span>{project.description}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
