"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.to(".hero-orbit", {
        yPercent: 18,
        rotation: 12,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1.2 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="inicio" ref={sectionRef}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orbit orbit-one" aria-hidden="true" />
      <div className="hero-orbit orbit-two" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-status hero-reveal">
          <span className="status-dot" />
          Agência de marketing digital
        </div>
        <h1 className="hero-reveal">
          Transformamos
          <br />
          <span>presença digital</span>
          <br />
          em resultados.
        </h1>
        <div className="hero-bottom hero-reveal">
          <p>
            Marketing estratégico, criatividade e performance para marcas que querem crescer,
            conquistar espaço e gerar resultados de verdade.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#servicos">
              Conheça nossas soluções <ArrowUpRight size={18} />
            </a>
            <a className="button button-secondary" href="#contato">
              Fale com um especialista
            </a>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#sobre" aria-label="Ir para a seção sobre">
        <ArrowDown size={18} />
        <span>Explorar</span>
      </a>
    </section>
  );
}
