import PlanCheckout, { type Plan } from "./components/PlanCheckout";
import ProjectPortfolio, {
  AboutPortfolioButton,
  type PortfolioProject,
} from "./components/ProjectPortfolio";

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
    title: "Identidade visual",
    description: "Uma identidade consistente, forte e reconhecível.",
    icon: "diamond",
  },
  {
    title: "Marketing digital",
    description: "Mais visibilidade, clientes e oportunidades para crescer.",
    icon: "megaphone",
  },
];

const projects: PortfolioProject[] = [
  {
    title: "Rock in Rio: conteúdo que gera vendas",
    category: "Campanha no TikTok",
    company: "Coca-Cola",
    companyUrl: "https://www.coca-cola.com/br/pt",
    sourceUrl: "https://ads.tiktok.com/business/en/inspiration/coca-cola-mais-vendas-rock-in-rio",
    image:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-2TpE4zf5bQqvVJz42c7MdE.png",
    logo:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-7n00nAipxuo14SKUNg1igk.jpg",
    metric: "+6,9% em vendas incrementais",
    work:
      "Para o Rock in Rio, a Coca-Cola publicou e impulsionou 236 conteúdos com trends, humor e criadores. A estratégia combinou formatos TopView, Top Feed e In-Feed Ads.",
    transformation:
      "O estudo Sales Lift citado no case reportou aumento incremental de 6,9% nas vendas da marca durante a campanha e mais de 730 milhões de visualizações nos conteúdos.",
  },
  {
    title: "A força da comunidade #Beautytok",
    category: "Beleza e creators",
    company: "L’Oréal Brasil",
    companyUrl: "https://www.loreal.com/pt-br/brazil/",
    sourceUrl: "https://ads.tiktok.com/business/en/inspiration/loreal-beautytok-topview",
    image:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-51I5XNoWUHFOgsByGrLjR0.jpg",
    logo:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-7tIgDDKNbOpeLV4oPkCga0.png",
    metric: "+43% em vendas incrementais no Brasil",
    work:
      "A marca co-criou vídeos nativos com creators para a comunidade #Beautytok e combinou Spark Ads, TopView e anúncios In-Feed, levando o público a lojas de e-commerce parceiras.",
    transformation:
      "O estudo Causal Impact reportou aumento incremental de 43% nas vendas dos produtos anunciados no Brasil durante a campanha. O case também mediu resultados em outros sete mercados.",
  },
  {
    title: "Dia dos Namorados: da descoberta à compra",
    category: "Campanha sazonal",
    company: "Natura",
    companyUrl: "https://www.natura.com.br/",
    sourceUrl: "https://ads.tiktok.com/business/en/inspiration/natura-dia-dos-namorados-unified-lift",
    image:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-4CkZIkfy8Bss6pHBVCvhEW.jpg",
    logo:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-35QdViUdjfveYVoe44VuoD.jpg",
    metric: "+11,35% em vendas incrementais",
    work:
      "Para lançar a linha Humor no Dia dos Namorados, a Natura ativou a hashtag #NamoradosNatura, conteúdo Spark Ads, um cupom exclusivo e TopView com Gesture Ads.",
    transformation:
      "O estudo Unified Lift reportou +11,35% em vendas incrementais: +14,39% no site e +9,27% no aplicativo. O estudo também indicou aumento em compradores e ticket médio.",
  },
  {
    title: "Black Friday de skincare no TikTok",
    category: "Beleza e e-commerce",
    company: "Creamy",
    companyUrl: "https://www.creamy.com.br/",
    sourceUrl: "https://ads.tiktok.com/business/en/inspiration/creamy-full-funnel-black-friday",
    image:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-dRJ1s2csEIsAzWxKutl0t.png",
    logo:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-3e79E35O1rinNlEzaPSvEO.png",
    metric: "+13% em vendas incrementais",
    work:
      "Na Black Friday, a Creamy combinou conteúdo contínuo com In-Feed Ads, Top Feed, TopView, Video Shopping Ads, ofertas e otimização de conversões para o site.",
    transformation:
      "O estudo combinado de Brand Lift e Conversion Lift reportou +13% em vendas incrementais. O ROAS ficou 46% acima da média dos meses anteriores de 2023.",
  },
  {
    title: "Rebranding: nova identidade, mais vendas",
    category: "Rebranding e mídia",
    company: "Pepsi",
    companyUrl: "https://www.pepsi.com/",
    sourceUrl: "https://ads.tiktok.com/business/en/inspiration/pepsi-rebranding-sales-lift",
    image:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-1ZpgEb0ePlbLpandQJGR1F.jpg",
    logo:
      "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-3d2JzK1lzuRyycpZ9bjN9R.jpg",
    metric: "+2,5% em vendas incrementais",
    work:
      "A campanha de rebranding no Brasil combinou TikTok Pulse, Top Feed e In-Feed Ads com conteúdos do embaixador Marcos Mion e criativos produzidos por parceiros do TikTok Creative Exchange. A fonte identifica a Ampfy como a agência responsável pela estratégia e execução.",
    transformation:
      "O estudo Nielsen Sales Lift reportou +2,5% em vendas incrementais, enquanto o Brand Lift apontou +14,2 pontos em Ad Recall. Os indicadores foram medidos para essa campanha de sete semanas, não como crescimento anual da Pepsi.",
  },
];

const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const plans: Plan[] = [
  {
    name: "Plano Essencial",
    price: "R$ 300/mês",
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
    name: "Plano Profissional",
    price: "R$ 700/mês",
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
    name: "Plano Premium",
    price: "R$ 1.500/mês",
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
      <section
        className="hero"
        id="inicio"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(7,7,7,.98) 0%, rgba(7,7,7,.78) 43%, rgba(7,7,7,.25) 76%, rgba(7,7,7,.08) 100%), url("${siteBasePath}/assets/inpacto-office.png")`,
        }}
      >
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
            <h2>Cases reais de mercado</h2>
            <p>Campanhas públicas, estratégias e resultados documentados.</p>
            <p className="portfolio-note">
              Exemplos de mercado que inspiram nossas estratégias; não representam projetos realizados pela INPACTO.
            </p>
            <a className="button button-dark" href="#contato">
              Ver todos os cases <Arrow />
            </a>
          </div>
          <ProjectPortfolio projects={projects} />
        </section>

        <section className="plans-section section page-width" id="planos">
          <div className="section-heading plans-heading">
            <span className="red-rule" />
            <h2>Planos para sua empresa</h2>
            <p>Escolha o plano ideal para o seu negócio crescer ainda mais</p>
            <ul className="plans-benefits">
              <li>
                <span className="benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2.5 20 6v5.5c0 5-3.4 8.8-8 10-4.6-1.2-8-5-8-10V6l8-3.5Z" />
                    <path d="m8.5 12 2.2 2.2 4.8-5" />
                  </svg>
                </span>
                <span>Suporte especializado</span>
              </li>
              <li>
                <span className="benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2.5 20 6v5.5c0 5-3.4 8.8-8 10-4.6-1.2-8-5-8-10V6l8-3.5Z" />
                    <path d="m8.5 12 2.2 2.2 4.8-5" />
                  </svg>
                </span>
                <span>Estratégias personalizadas</span>
              </li>
              <li>
                <span className="benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2.5 20 6v5.5c0 5-3.4 8.8-8 10-4.6-1.2-8-5-8-10V6l8-3.5Z" />
                    <path d="m8.5 12 2.2 2.2 4.8-5" />
                  </svg>
                </span>
                <span>Gestão Personalizada</span>
              </li>
            </ul>
          </div>
          <div className="plans-content">
            <PlanCheckout plans={plans} />
            <p className="plans-note">As entregas de cada plano podem ser ajustadas às necessidades da sua empresa.</p>
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div
            className="about-image"
            role="img"
            aria-label="Ambiente criativo da INPACTO"
            style={{ backgroundImage: `url("${siteBasePath}/assets/inpacto-office.png")` }}
          />
          <div className="about-copy">
            <span className="red-rule" />
            <h2>Sobre a INPACTO</h2>
            <p>
              Somos uma agência de Social Media apaixonada por inovação,
              criatividade e resultados. Nosso propósito é ajudar marcas a se
              destacarem no digital, conectando pessoas, gerando valor e
              impulsionando negócios.
            </p>
            <AboutPortfolioButton projects={projects} />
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
              <h2>O que nossos clientes dizem</h2>
              <p>Confiança construída com proximidade e resultados.</p>
            </div>
            <div className="testimonial-list">
              <blockquote>
                <span className="quote-mark" aria-hidden="true">“</span>
                <div>
                  <p>
                    Conteúdo, estratégia e atendimento precisam caminhar juntos
                    para construir uma presença digital consistente.
                  </p>
                  <cite>Nosso compromisso com cada cliente</cite>
                </div>
              </blockquote>
              <blockquote>
                <span className="quote-mark" aria-hidden="true">“</span>
                <div>
                  <p>
                    Cada projeto começa com objetivos claros, comunicação próxima
                    e decisões alinhadas à realidade do negócio.
                  </p>
                  <cite>Como trabalhamos na INPACTO</cite>
                </div>
              </blockquote>
            </div>
          </div>
          <div
            className="contact-card"
            id="contato"
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(12,12,12,.94), rgba(12,12,12,.58)), url("${siteBasePath}/assets/inpacto-office.png")`,
            }}
          >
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
            <div className="footer-social" aria-label="Redes sociais da INPACTO">
              <a href="https://www.instagram.com/inpactosocialmedia/" target="_blank" rel="noreferrer" aria-label="Instagram da INPACTO">IG</a>
              <a href="https://www.tiktok.com/@inpactosocialmedia" target="_blank" rel="noreferrer" aria-label="TikTok da INPACTO">TT</a>
              <a href="https://www.linkedin.com/company/inpacto-social-media/" target="_blank" rel="noreferrer" aria-label="LinkedIn da INPACTO">IN</a>
            </div>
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
