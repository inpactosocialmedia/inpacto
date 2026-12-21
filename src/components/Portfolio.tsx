"use client";

import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    name: "Sistema de marca",
    category: "Identidade visual",
    description: "Construção visual para presença consistente em todos os pontos de contato.",
    image: "/inpacto/projects/brand-work.jpg",
  },
  {
    name: "Campanha digital",
    category: "Social & conteúdo",
    description: "Direção criativa aplicada a uma linguagem editorial contemporânea.",
    image: "/inpacto/projects/campaign-work.jpg",
  },
  {
    name: "Performance criativa",
    category: "Tráfego pago",
    description: "Composição estratégica de peças pensadas para comunicação e conversão.",
    image: "/inpacto/projects/performance-work.jpg",
  },
  {
    name: "Estratégia de crescimento",
    category: "Planejamento",
    description: "Direção estratégica conectada a dados, oportunidades e objetivos de negócio.",
    image: "/inpacto/projects/strategy-work.jpg",
  },
  {
    name: "Conteúdo para redes",
    category: "Social media",
    description: "Produção visual pensada para posicionar a marca e gerar relacionamento.",
    image: "/inpacto/projects/social-work.jpg",
  },
  {
    name: "Experiência da marca",
    category: "Branding",
    description: "Comunicação integrada para transformar presença em percepção de valor.",
    image: "/inpacto/projects/studio-work.jpg",
  },
];

export function Portfolio() {
  return (
    <section className="section portfolio" id="projetos">
      <div className="container">
        <SectionHeading eyebrow="Projetos" title="Ideias que ganham vida. Marcas que ganham espaço." />
      </div>
      <div className="projects-carousel" aria-label="Galeria de projetos">
        <div className="projects-track">
          {[...projects, ...projects].map((project, index) => (
            <article className="project-card" key={`${project.name}-${index}`} aria-hidden={index >= projects.length}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={`Projeto: ${project.name}`}
                  fill
                  sizes="(max-width: 768px) 82vw, (max-width: 1200px) 42vw, 32vw"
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
