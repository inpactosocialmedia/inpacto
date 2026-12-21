"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const whatsappUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://wa.me/5500000000000?text=Ol%C3%A1!%20Quero%20impulsionar%20minha%20marca.";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact-content > *", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contato" ref={ref}>
      <div className="contact-mark" aria-hidden="true">IN</div>
      <div className="container contact-content">
        <p className="eyebrow eyebrow-light"><span />Vamos conversar</p>
        <h2>Seu próximo nível começa com um impacto.</h2>
        <p className="contact-description">
          Vamos construir uma presença digital mais forte e transformar oportunidades em crescimento.
        </p>
        <a className="button button-primary contact-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          Quero impulsionar minha marca <ArrowUpRight size={20} />
        </a>
      </div>
    </section>
  );
}
