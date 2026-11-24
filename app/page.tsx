import Image from "next/image";
import { MissionBox } from "./MissionBox";

const CREW = [
  {
    role: "👑 A Chefe Suprema",
    name: "CAROL",
    bio: "Dona do controle da casa, do coração do Tiago e única autoridade capaz de liberar o alvará do videogame.",
    statLabel: "Mandar na Casa",
    statValue: "100%",
  },
  {
    role: "🎮 O Piloto Solicitate",
    name: "TIAGO",
    bio: "Esperou 13 anos desde o GTA V! Marido dedicado e pai apaixonado pedindo algumas horinhas em Vice City.",
    statLabel: "Ansiedade GTA VI",
    statValue: "999%",
  },
  {
    role: "🏎️ Co-Piloto Sênior",
    name: "ANTÔNIO",
    bio: "Pronto pra escolher a cor dos carros esportivos e dar risada no colo do papai e da mamãe.",
    statLabel: "Energia & Fofura",
    statValue: "100%",
  },
  {
    role: "🎀 Princesa de Vice City",
    name: "MARIA",
    bio: "Com seu vestidinho lilás e lacinho, já domina toda a praia de Leonida só com um olhar.",
    statLabel: "Charme Absoluto",
    statValue: "100%",
  },
];

const FEATURES = [
  {
    icon: "💑",
    title: "Primeiro Casal Protagonista (Lucia & Jason)",
    text: "Pela primeira vez na história da franquia, a história gira em torno de um casal parceiro em tudo — praticamente uma homenagem a nós dois (só que sem assaltar bancos 😂).",
  },
  {
    icon: "🌅",
    title: "Retorno a Vice City & Estado de Leonida",
    text: "Inspirado em Miami e na Flórida! Praias com pôr do sol neon igualzinho à nossa foto, iates, pântanos com jacarés nos Everglades e estradas sobre o mar.",
  },
  {
    icon: "📱",
    title: "Redes Sociais e Mundo Ultra-Vivo",
    text: "O jogo tem uma internet própria dentro dele com vídeos curtos em tempo real das loucuras que acontecem na cidade, praias lotadas e inteligência artificial inédita.",
  },
  {
    icon: "⏳",
    title: "13 Anos de Espera (Desde 2013!)",
    text: "Quando o último GTA lançou, nem imaginávamos tudo que viveríamos juntos até hoje com o Antônio e a Maria. É um evento que só acontece uma vez por década!",
  },
];

export default function HomePage() {
  return (
    <>
      <header className="hud-bar">
        <div className="hud-logo">
          <span>🌴</span> VICE CITY FAMILY
        </div>
        <div
          className="wanted-stars"
          title="Nível de Amor pela Família: 5 Estrelas"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="star">
              ★
            </span>
          ))}
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="badge-launch">🔥 Lançamento Mundial Essa Semana 🔥</div>
          <h1>
            GRAND THEFT AUTO VI
            <span className="vice-script">Operação: Carol &amp; Tiago</span>
          </h1>
          <p className="hero-subtitle">
            Um comunicado oficial (e muito carinhoso) sobre o maior lançamento
            da década.
          </p>

          <div className="poster-wrapper">
            <div className="poster-inner">
              <Image
                src="/familia-gta.jpg"
                alt="Tiago, Carol, Antônio e Maria em Vice City - GTA VI"
                width={1195}
                height={1600}
                priority
                unoptimized
              />
              <div className="poster-overlay">
                <div className="poster-tag">
                  <span>FAMÍLIA EM LEONIDA</span>
                  <span className="location">Vice City Beach</span>
                </div>
                <p className="poster-caption">
                  Carol, Tiago, Antônio &amp; Maria dominando Ocean Drive no pôr
                  do sol.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="section-title">
            ⚡ NOSSA <span className="accent">EQUIPE VIP</span>
          </h2>
          <p className="section-desc">
            Antes de explorar o mapa do jogo, essa aqui é a gangue oficial da
            vida real:
          </p>

          <div className="crew-grid">
            {CREW.map((member) => (
              <div key={member.name} className="crew-card">
                <div className="crew-role">{member.role}</div>
                <div className="crew-name">{member.name}</div>
                <p className="crew-bio">{member.bio}</p>
                <div className="stat-row">
                  <span>{member.statLabel}</span>
                  <span>{member.statValue}</span>
                </div>
                <div className="stat-bar">
                  <div className="stat-fill" style={{ width: "100%" }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">
            🌴 POR QUE <span className="accent">GTA VI</span> É HISTÓRICO?
          </h2>
          <p className="section-desc">
            Carol, olha só as coisas incríveis que colocaram nesse jogo depois
            de mais de uma década de espera:
          </p>

          <div className="features-list">
            {FEATURES.map((feat) => (
              <div key={feat.title} className="feature-card">
                <div className="feature-icon">{feat.icon}</div>
                <div className="feature-content">
                  <h3>{feat.title}</h3>
                  <p>{feat.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <MissionBox />

        <footer>
          Feito com muito amor por Tiago para Carol, Antônio &amp; Maria ❤️🌴
        </footer>
      </main>
    </>
  );
}
