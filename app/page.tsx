import PlanCheckout, { type Plan } from "./components/PlanCheckout";

type IconName = "growth" | "video" | "camera" | "megaphone" | "rocket" | "diamond";

const services: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Gestão de redes sociais",
    description: "Conecte-se com seu público e fortaleça sua presença digital.",
    icon: "growth",
  },
  {
    title: "Criação de vídeos",
    description: "Conte histórias que prendem a atenção e geram conexão.",
    icon: "video",
  },
  {
    title: "Fotografia profissional",
    description: "Imagens que valorizam sua marca e seus produtos.",
    icon: "camera",
  },
  {
    title: "Marketing digital",
    description: "Mais visibilidade, clientes e oportunidades para crescer.",
    icon: "megaphone",
  },
];

const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const plans: Plan[] = [
  {
    name: "Basic",
    price: "R$ 300",
    amount: 300,
    qrImage: `${siteBasePath}/assets/pix-basic.png`,
    description: "O essencial para começar a fortalecer sua presença digital.",
    features: [
      "Planejamento mensal de conteúdo",
      "Gestão de uma rede social",
      "Criação de conteúdo para feed",
      "Relatório de desempenho",
    ],
  },
  {
    name: "Intermediário",
    price: "R$ 700",
    amount: 700,
    qrImage: `${siteBasePath}/assets/pix-intermediario.png`,
    description: "Mais consistência e variedade para ampliar sua conexão com o público.",
    features: [
      "Estratégia de conteúdo personalizada",
      "Gestão de até duas redes sociais",
      "Conteúdo para feed e stories",
      "Acompanhamento e relatório mensal",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "R$ 1.500",
    amount: 1500,
    qrImage: `${siteBasePath}/assets/pix-premium.png`,
    description: "Uma solução completa para marcas prontas para crescer.",
    features: [
      "Estratégia digital completa",
      "Gestão de até três redes sociais",
      "Conteúdo para feed, stories e vídeos",
      "Acompanhamento prioritário",
    ],
  },
];

function Icon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" {...common}>
      {name === "growth" && (
        <>
          <path d="M7 39h34M12 33v-8m9 8V18m9 15V13m9 20V7" />
          <path d="m8 18 11-7 8 3L40 5m-8 0h8v8" />
        </>
      )}
      {name === "video" && (
        <>
          <rect x="5" y="10" width="38" height="28" rx="6" />
          <path d="m20 18 11 6-11 6z" />
        </>
      )}
      {name === "camera" && (
        <>
          <path d="M7 16h8l3-5h12l3 5h8a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3Z" />
          <circle cx="24" cy="27" r="8" />
          <path d="M35 21h.02" />
        </>
      )}
      {name === "megaphone" && (
        <>
          <path d="m7 21 29-10v26L7 27zM7 21H4v6h3m8 2 4 12h8l-5-9m14-13 6-5m-6 22 6 5m-5-13h8" />
        </>
      )}
      {name === "rocket" && (
        <>
          <path d="M28 9c5-5 11-5 13-5 0 2 0 8-5 13L23 30l-9-9z" />
          <path d="m14 21-7 1-4 8 11-1m9 1-1 7 8 4 1-11M11 36c-3 0-5 2-6 6 4-1 6-3 6-6Z" />
          <circle cx="31" cy="13" r="3" />
        </>
      )}
      {name === "diamond" && (
        <>
          <path d="m4 17 8-10h24l8 10-20 25z" />
          <path d="m4 17 20 25 20-25M12 7l4 10 8-10 8 10 4-10M4 17h40" />
        </>
      )}
    </svg>
  );
}

function BrandMark({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand-mark${footer ? " brand-mark-footer" : ""}`}
      href="#inicio"
      aria-label="INPACTO Social Media — início"
    >
      <img src={`${siteBasePath}/assets/logo.png`} alt="INPACTO Social Media" />
    </a>
  );
}

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function Home() {
  return (
    <>
      <section className="hero" id="inicio">
        <header className="site-header">
          <div className="header-inner page-width">
            <BrandMark />
            <nav className="main-nav" aria-label="Navegação principal">
              <a className="active" href="#inicio">Início</a>
              <a href="#servicos">Serviços</a>
              <a href="#portfolio">Portfólio</a>
              <a href="#planos">Planos</a>
              <a href="#sobre">Sobre nós</a>
              <a href="#contato">Contato</a>
            </nav>
            <a className="header-contact" href="#contato">
              <span className="whatsapp-icon" aria-hidden="true">◉</span>
              Fale conosco
            </a>
          </div>
        </header>

        <div className="hero-content page-width">
          <div className="hero-copy">
            <p className="eyebrow">Estratégia <i /> Criatividade <i /> Resultados</p>
            <h1>
              Sua marca em destaque no mundo <span>digital.</span>
            </h1>
            <p className="hero-description">
              Na INPACTO Social Media, transformamos sua presença online em
              resultados reais, com estratégias personalizadas e conteúdo que
              conecta.
            </p>
            <div className="hero-actions">
              <a className="button button-red" href="#contato">
                Solicite um orçamento <Arrow />
              </a>
              <a className="button button-outline" href="#servicos">
                Conheça nossos serviços <span aria-hidden="true">›</span>
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#servicos" aria-label="Rolar para serviços">
            <span />
          </a>
        </div>
      </section>

      <main>
        <section className="services-section section page-width" id="servicos">
          <div className="section-heading">
            <span className="red-rule" />
            <h2>Nossos serviços</h2>
            <p>Soluções completas para impulsionar sua marca.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon"><Icon name={service.icon} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section section page-width" id="portfolio">
          <div className="portfolio-intro">
            <span className="red-rule" />
            <h2>Estratégia que vira presença</h2>
            <p>
              Cada projeto recebe planejamento, acompanhamento e execução alinhados aos objetivos da sua marca.
            </p>
            <a className="button button-dark" href="#contato">
              Conheça a INPACTO <Arrow />
            </a>
          </div>
          <div className="credibility-grid" aria-label="Diferenciais da INPACTO">
            <article>
              <span>01</span>
              <h3>Estratégia sob medida</h3>
              <p>Conteúdo planejado para o público, o momento e os objetivos da sua empresa.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Execução consistente</h3>
              <p>Calendário organizado, produção cuidadosa e presença regular nas redes sociais.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Acompanhamento próximo</h3>
              <p>Comunicação clara, ajustes contínuos e decisões alinhadas com a sua equipe.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Decisões por dados</h3>
              <p>Relatórios de desempenho para entender o que funciona e melhorar os próximos resultados.</p>
            </article>
          </div>
        </section>

        <section className="plans-section section page-width" id="planos">
          <div className="section-heading plans-heading">
            <span className="red-rule" />
            <h2>Planos para sua empresa</h2>
            <p>
              Escolha o nível de suporte ideal. Cada plano pode ser ajustado
              aos objetivos e à realidade da sua marca.
            </p>
          </div>
          <PlanCheckout plans={plans} />
          <p className="plans-note">As entregas de cada plano podem ser ajustadas às necessidades da sua empresa.</p>
        </section>

        <section className="about-section" id="sobre">
          <div className="about-image" role="img" aria-label="Ambiente criativo da INPACTO" />
          <div className="about-copy">
            <span className="red-rule" />
            <h2>Sobre a INPACTO</h2>
            <p>
              Somos uma agência de Social Media apaixonada por inovação,
              criatividade e resultados. Nosso propósito é ajudar marcas a se
              destacarem no digital, conectando pessoas, gerando valor e
              impulsionando negócios.
            </p>
            <a className="button button-dark about-portfolio-trigger" href="#contato">
              Solicite uma proposta <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="values-list">
            <li><Icon name="rocket" /><span>Estratégia<br />personalizada</span></li>
            <li><Icon name="diamond" /><span>Criatividade<br />que conecta</span></li>
            <li><Icon name="growth" /><span>Resultados<br />com propósito</span></li>
          </ul>
        </section>

        <section className="closing-section section page-width">
          <div className="testimonial">
            <div className="section-heading">
              <span className="red-rule" />
              <h2>Compromisso com o seu crescimento</h2>
              <p>Uma parceria construída com clareza, cuidado e propósito.</p>
            </div>
            <div className="commitment-card">
              <span className="quote-mark" aria-hidden="true">✓</span>
              <div>
                <p>
                  Estratégia personalizada, entrega transparente e foco em fortalecer
                  a presença digital da sua marca.
                </p>
                <span className="commitment-label">Nosso compromisso com cada cliente</span>
              </div>
            </div>
          </div>
          <div className="contact-card" id="contato">
            <span className="red-rule" />
            <h2>Pronto para impulsionar sua marca?</h2>
            <p>
              Vamos conversar sobre seus objetivos e descobrir como sua marca
              pode crescer no digital.
            </p>
            <a
              className="button button-red"
              href="https://wa.me/?text=Ol%C3%A1%2C%20quero%20conhecer%20os%20servi%C3%A7os%20da%20INPACTO%20Social%20Media."
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true">◉</span> Fale com a gente pelo WhatsApp <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main page-width">
          <div className="footer-brand">
            <BrandMark footer />
            <p>Conectando marcas, criando oportunidades e gerando impacto no digital.</p>
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <nav aria-label="Navegação do rodapé">
              <a href="#inicio">Início</a>
              <a href="#servicos">Serviços</a>
              <a href="#portfolio">Portfólio</a>
              <a href="#planos">Planos</a>
              <a href="#sobre">Sobre nós</a>
            </nav>
          </div>
          <div className="footer-contact">
            <h2>Vamos crescer juntos?</h2>
            <p>Conte para nós o que sua marca precisa.</p>
            <a className="footer-cta" href="#contato">Fale com a nossa equipe <Arrow /></a>
          </div>
        </div>
        <div className="footer-bottom page-width">
          <span>© {new Date().getFullYear()} INPACTO Social Media. Todos os direitos reservados.</span>
          <a href="#contato">Estratégia, criatividade e resultados.</a>
        </div>
      </footer>
    </>
  );
}
