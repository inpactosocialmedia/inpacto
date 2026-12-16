"use client";

import { useEffect, useRef, useState } from "react";

export type PortfolioProject = {
  title: string;
  category: string;
  company: string;
  companyUrl: string;
  sourceUrl: string;
  image: string;
  logo: string;
  metric: string;
  work: string;
  transformation: string;
};

function ProjectDetailsDialog({
  project,
  onClose,
  titleId,
}: {
  project: PortfolioProject | null;
  onClose: () => void;
  titleId: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (project && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog?.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      className="checkout-dialog portfolio-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClose={onClose}
    >
      {project && (
        <div className="portfolio-dialog-content">
          <button
            className="dialog-close"
            type="button"
            aria-label="Fechar detalhes do projeto"
            onClick={onClose}
          >
            ×
          </button>
          <div className="portfolio-dialog-brand">
            <img src={project.logo} alt={`Logo ${project.company}`} />
            <span>Case público de referência</span>
          </div>
          <p className="dialog-eyebrow">{project.company}</p>
          <h2 id={titleId}>{project.title}</h2>
          <div className="portfolio-result">
            <span>Resultado medido na campanha</span>
            <strong>{project.metric}</strong>
            <p>{project.transformation}</p>
          </div>
          <div className="portfolio-work">
            <h3>O que foi realizado</h3>
            <p>{project.work}</p>
          </div>
          <div className="portfolio-dialog-links">
            <a
              className="button button-dark"
              href={project.companyUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visitar site da empresa <span aria-hidden="true">↗</span>
            </a>
            <a
              className="portfolio-source-link"
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Consultar estudo publicado pelo TikTok for Business <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="portfolio-disclaimer">
            Referência externa: este case não foi realizado pela INPACTO. O resultado é o
            indicador reportado pela fonte para a campanha, não o crescimento anual de toda
            a empresa.
          </p>
        </div>
      )}
    </dialog>
  );
}

export default function ProjectPortfolio({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <>
      <div className="project-carousel" role="region" aria-label="Cases públicos de referência">
        <div className="project-track">
          {[...projects, ...projects].map((project, index) => (
            <button
              className="project-card"
              key={`${project.company}-${index}`}
              type="button"
              aria-label={`Abrir case ${project.title}, ${project.company}`}
              aria-hidden={index >= projects.length}
              tabIndex={index >= projects.length ? -1 : 0}
              onClick={() => setSelectedProject(project)}
              style={{ backgroundImage: `url("${project.image}")` }}
            >
              <span className="project-logo">
                <img src={project.logo} alt="" />
              </span>
              <span className="project-caption">
                <span>{project.category}</span>
                <span className="project-title">{project.title}</span>
                <span className="project-metric">{project.metric}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <ProjectDetailsDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        titleId="portfolio-dialog-title"
      />
    </>
  );
}

export function AboutPortfolioButton({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isGalleryOpen && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!isGalleryOpen && dialog?.open) {
      dialog.close();
    }
  }, [isGalleryOpen]);

  return (
    <>
      <button
        className="button button-dark about-portfolio-trigger"
        type="button"
        onClick={() => setIsGalleryOpen(true)}
      >
        Conheça nosso trabalho <span aria-hidden="true">→</span>
      </button>
      <dialog
        className="checkout-dialog about-portfolio-dialog"
        ref={dialogRef}
        aria-labelledby="about-portfolio-title"
        onCancel={() => setIsGalleryOpen(false)}
        onClose={() => setIsGalleryOpen(false)}
      >
        <div className="about-portfolio-dialog-content">
          <button
            className="dialog-close"
            type="button"
            aria-label="Fechar projetos"
            onClick={() => setIsGalleryOpen(false)}
          >
            ×
          </button>
          <span className="red-rule" />
          <h2 id="about-portfolio-title">Cases reais de mercado</h2>
          <p className="about-portfolio-intro">
            Campanhas públicas de marcas reconhecidas, com imagens, contexto e resultados
            publicados pelas fontes.
          </p>
          <p className="portfolio-disclaimer">
            São referências externas, não trabalhos realizados pela INPACTO. Clique em um
            case para consultar os detalhes e a fonte original.
          </p>
          <div className="about-work-grid">
            {projects.map((project) => (
              <button
                className="about-project-card"
                key={project.company}
                type="button"
                aria-label={`Ver detalhes de ${project.title}, ${project.company}`}
                onClick={() => setSelectedProject(project)}
              >
                <span className="about-project-image">
                  <img className="about-project-photo" src={project.image} alt="" />
                  <img className="about-project-logo" src={project.logo} alt="" />
                </span>
                <span className="about-project-copy">
                  <span>{project.company} · {project.category}</span>
                  <strong>{project.title}</strong>
                  <span className="about-project-metric">{project.metric}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </dialog>
      <ProjectDetailsDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        titleId="about-project-dialog-title"
      />
    </>
  );
}
