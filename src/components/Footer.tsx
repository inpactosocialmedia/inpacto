import Image from "next/image";
import { ArrowUpRight, Camera, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/";
  const whatsappUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://wa.me/5500000000000";
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contato@inpacto.com";

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div>
          <a className="logo footer-logo" href="#inicio" aria-label="INPACTO — início">
            <Image
              src="/inpacto/assets/logo.png"
              alt="INPACTO"
              width={2172}
              height={724}
              sizes="380px"
            />
          </a>
          <p>Estratégia, criatividade e performance para marcas prontas para crescer.</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <p>Explore</p>
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className="footer-social">
          <p>Conecte-se</p>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer"><Camera size={18} /> Instagram <ArrowUpRight size={14} /></a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp <ArrowUpRight size={14} /></a>
          <a href={`mailto:${email}`}><Mail size={18} /> {email} <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 INPACTO. Todos os direitos reservados.</span>
        <span>INPACTO — Estratégia que gera impacto.</span>
      </div>
    </footer>
  );
}
