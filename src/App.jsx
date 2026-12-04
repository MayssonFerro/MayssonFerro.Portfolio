import React from "react";

const featuredProjects = [
  {
    number: "01",
    name: "CheckPoint",
    category: "Games · Comunidade",
    type: "Aplicativo mobile",
    description:
      "Um ponto de encontro para quem leva jogos a sério — e se diverte falando sobre eles. Registre suas experiências, descubra novos títulos e compartilhe reviews com a comunidade.",
    image: "/assets/checkpoint-logo.png",
    imageAlt: "Bandeira pixel art laranja do aplicativo CheckPoint",
    visualLabel: "Seu próximo jogo começa aqui",
    features: ["Reviews da comunidade", "Busca de jogos", "Perfis de jogador"],
    technologies: ["React Native", "Expo", "Node.js", "MongoDB"],
    repository: "https://github.com/MayssonFerro/CheckPoint",
    theme: "checkpoint",
  },
  {
    number: "02",
    name: "Projeto-TVs",
    category: "Educação · Comunicação",
    type: "Sistema web · IFMS",
    description:
      "Uma central para levar informação a cada tela do campus. Gerencie avisos, eventos e conteúdos programados em um só lugar, com atualizações pensadas para a rotina do IFMS.",
    image: "/assets/projeto-tvs-campus.jpeg",
    imageAlt:
      "Peça de divulgação de formatura exibida como exemplo de publicação do sistema",
    visualLabel: "Informação em todos os espaços",
    features: ["Conteúdo agendado", "Gestão de telas", "Avisos e eventos"],
    technologies: ["Flask", "Python", "JavaScript", "SQLite"],
    repository: "https://github.com/MayssonFerro/Projeto-TVs",
    theme: "projeto-tvs",
  },
  {
    number: "03",
    name: "Academic Side Quest",
    category: "Extensão · TADS",
    type: "Projeto colaborativo · IFMS",
    description:
      "Sistema web para submissão e validação de horas complementares, desenvolvido na disciplina Atividades de Extensão IV do curso de TADS no IFMS. Minha contribuição foi no front-end.",
    visualLabel: "Missões acadêmicas",
    features: ["Projeto colaborativo", "Front-end", "IFMS · TADS"],
    technologies: ["Projeto colaborativo", "Front-end", "IFMS · TADS"],
    repository: "https://github.com/Netinhoalves/academic-side-quest",
    secondaryLink: "https://academicsidequest.chilecentral.cloudapp.azure.com/",
    secondaryLabel: "Acessar projeto",
    theme: "academic-side-quest",
  },
];

const otherProjects = [
  {
    number: "04",
    name: "Casamento Breno e Izabela",
    category: "Site · Convite",
    type: "Projeto pessoal",
    description:
      "Site-convite para um casamento, com contagem regressiva, informações do evento, lista de presentes e localização.",
    visualLabel: "Um dia especial, em cada detalhe",
    technologies: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/MayssonFerro/casamento-breno-e-izabela",
    theme: "casamento",
  },
];

const academicActivities = [
  {
    category: "Aplicação web · Go",
    name: "Projeto final em Go",
    description:
      "Sistema de controle de estoque com cadastro, consulta, edição e exclusão de produtos.",
    technologies: ["Go", "Gin", "GORM", "SQLite"],
    repository: "https://github.com/MayssonFerro/projeto-final-golang",
  },
  {
    category: "Exercícios · Go",
    name: "Exercícios de Go",
    description:
      "Portfólio de exercícios práticos de uma disciplina eletiva, com exemplos de código e resultados.",
    technologies: ["Go", "HTML", "CSS"],
    repository: "https://github.com/MayssonFerro/exercicios-golang",
  },
  {
    category: "Sistemas distribuídos",
    name: "Exclusão mútua distribuída",
    description:
      "Implementação didática do algoritmo Ricart–Agrawala, com troca de mensagens HTTP entre processos.",
    technologies: ["Python", "HTTP"],
    repository: "https://github.com/MayssonFerro/apresentacao-pratica",
  },
  {
    category: "Desenvolvimento web",
    name: "Web 1",
    description:
      "Exercícios, anotações e avaliações de Desenvolvimento Web do curso de Tecnologia em Análise e Desenvolvimento de Sistemas.",
    technologies: ["HTML"],
    repository: "https://github.com/MayssonFerro/web1",
  },
  {
    category: "Aplicação web · Python",
    name: "Frameworks",
    description:
      "Aplicação para cadastrar cursos e alunos, feita com Flask, SQLAlchemy e banco SQLite.",
    technologies: ["Flask", "SQLAlchemy", "SQLite"],
    repository: "https://github.com/MayssonFerro/frameworks",
  },
  {
    category: "Jogo web",
    name: "Snake Game",
    description:
      "Jogo da cobrinha em uma interface web, com uma aplicação Flask servindo as páginas do jogo.",
    technologies: ["Flask", "HTML", "CSS", "JavaScript"],
    repository: "https://github.com/MayssonFerro/snake_game",
  },
  {
    category: "Educação · Plataforma",
    name: "Linkando",
    description:
      "Proposta de plataforma de educação online com cursos e materiais de estudo para alunos de escolas públicas.",
    technologies: ["CSS"],
    repository: "https://github.com/MayssonFerro/Linkando",
  },
  {
    category: "Estudos · Python",
    name: "POO 2024",
    description:
      "Exercícios de orientação a objetos sobre classes, encapsulamento, herança, polimorfismo e exceções.",
    technologies: ["Python"],
    repository: "https://github.com/MayssonFerro/poo_2024",
  },
  {
    category: "Desenvolvimento web · Estudos",
    name: "Web Dinâmico 2024",
    description:
      "Atividades de páginas web com DOM, eventos, validação de formulários e JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/MayssonFerro/webdinamico_2024",
  },
  {
    category: "Algoritmos · IFMS",
    name: "Algoritmos em Python",
    description:
      "Exercícios e tarefas de algoritmos e lógica de programação feitos durante as aulas.",
    technologies: ["Python"],
    repository: "https://github.com/MayssonFerro/ifms-algoritmos-python",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" />
    </svg>
  );
}

function ProjectArtwork({ project }) {
  if (project.image) {
    return (
      <div className={`project-artwork project-artwork--${project.theme}`}>
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="project-image"
        />
        {project.theme === "projeto-tvs" && (
          <span className="screen-indicator" aria-hidden="true">
            <span />
            AO VIVO NO CAMPUS
          </span>
        )}
      </div>
    );
  }

  if (project.theme === "academic-side-quest") {
    return (
      <div className="project-artwork academic-artwork" aria-hidden="true">
        <div className="academic-window">
          <div className="academic-window-nav">
            <span />
            <span />
            <span />
          </div>
          <div className="academic-window-content">
            <span className="academic-window-label">HORAS COMPLEMENTARES</span>
            <span className="academic-window-title">
              Missões
              <br />
              acadêmicas
            </span>
            <span className="screen-line" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`project-artwork project-artwork--${project.theme} project-monogram`}
      aria-hidden="true"
    >
      <span>{project.name === "Casamento Breno e Izabela" ? "B · I" : "MF"}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-card--${project.theme}`}>
      <div className="project-art">
        <div className="art-glow" />
        <span className="art-index">{project.number} / PROJETO</span>
        <ProjectArtwork project={project} />
        <span className="art-caption">{project.visualLabel}</span>
        <span className="art-decoration" aria-hidden="true">
          ✳
        </span>
      </div>

      <div className="project-details">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.type}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>

        {project.features && (
          <ul className="project-features" aria-label="Destaques do projeto">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <div className="project-bottom">
          <ul className="tech-list" aria-label="Tecnologias e características">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <div className="project-actions">
            <a
              className="project-link"
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver repositório ${project.name} no GitHub (abre em nova aba)`}
            >
              <span>Ver repositório</span>
              <ArrowIcon />
            </a>
            {project.secondaryLink && (
              <a
                className="project-link secondary-project-link"
                href={project.secondaryLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{project.secondaryLabel}</span>
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function AcademicCard({ activity }) {
  return (
    <article className="academic-card">
      <p className="project-kicker">{activity.category}</p>
      <h3>{activity.name}</h3>
      <p className="academic-description">{activity.description}</p>
      <ul className="tech-list" aria-label="Tecnologias">
        {activity.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <a
        className="project-link"
        href={activity.repository}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver repositório ${activity.name} no GitHub (abre em nova aba)`}
      >
        Ver repositório <ArrowIcon />
      </a>
    </article>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Maysson Ferro, início">
          MF<span>.</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#atividades">Atividades IFMS</a>
          <a href="#sobre">Sobre</a>
          <a
            className="header-github"
            href="https://github.com/MayssonFerro"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Portfólio de projetos
            </p>
            <h1>
              Boas ideias
              <br />
              ganham <span>forma.</span>
            </h1>
            <div className="hero-bottom">
              <p>
                Sou Maysson Ferro. Transformo problemas do dia a dia em
                experiências digitais úteis, cuidadosas e feitas para pessoas.
              </p>
              <a className="scroll-link" href="#projetos">
                <span>Conheça os projetos</span>
                <span className="scroll-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <span className="hero-orbit hero-orbit--outer" />
            <span className="hero-orbit hero-orbit--inner" />
            <span className="hero-spark">✳</span>
            <span className="hero-monogram">MF</span>
            <span className="hero-coordinate">
              MS · BR
              <br />
              20°47&apos; S
            </span>
            <span className="hero-aside-note">
              PROJETO
              <br />
              IDEIA
              <br />
              IMPACTO
            </span>
          </div>
          <div className="hero-footnote">
            <span>DESENVOLVIMENTO COM PROPÓSITO</span>
            <span>01 — 03</span>
          </div>
        </section>

        <section className="projects-section" id="projetos">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-eyebrow">
                  Projetos selecionados <span className="eyebrow-line" />
                </p>
                <h2>
                  Cada projeto,
                  <br />
                  <span>um universo.</span>
                </h2>
              </div>
              <p className="section-note">
                Produtos com personalidade própria, criados para contextos
                diferentes e com um objetivo em comum: fazer a diferença.
              </p>
            </div>

            <div className="project-grid">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>

            <p className="projects-footnote">
              <span>{String(featuredProjects.length).padStart(2, "0")}</span>{" "}
              projetos em destaque <span className="footnote-line" />
              mais ideias a caminho
            </p>
          </div>
        </section>

        <section
          className="more-projects-section page-width"
          id="outros-projetos"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">
                Outros projetos <span className="eyebrow-line" />
              </p>
              <h2>Mais projetos.</h2>
            </div>
            <p className="section-note">Projetos pessoais.</p>
          </div>
          <div className="project-grid other-project-grid">
            {otherProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section className="academic-section" id="atividades">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-eyebrow">
                  Estudos e trabalhos publicados{" "}
                  <span className="eyebrow-line" />
                </p>
                <h2>
                  Atividades acadêmicas
                  <br />
                  <span>IFMS · TADS.</span>
                </h2>
              </div>
              <p className="section-note">
                Repositórios de estudo e atividades. A descrição de cada cartão
                indica a disciplina quando ela está documentada no próprio
                projeto.
              </p>
            </div>
            <div className="academic-grid">
              {academicActivities.map((activity) => (
                <AcademicCard key={activity.name} activity={activity} />
              ))}
            </div>
          </div>
        </section>

        <section
          className="profile-repository-section page-width"
          aria-labelledby="profile-repository-title"
        >
          <div className="profile-repository-card">
            <div>
              <p className="project-kicker">Perfil · README</p>
              <h2 id="profile-repository-title">Repositório de perfil</h2>
              <p>
                README do perfil do GitHub com apresentação pessoal, tecnologias
                e estatísticas. Este repositório não é uma atividade acadêmica.
              </p>
            </div>
            <a
              className="project-link"
              href="https://github.com/MayssonFerro/MayssonFerro"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver repositório de perfil no GitHub (abre em nova aba)"
            >
              Ver repositório <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="about-section page-width" id="sobre">
          <div className="about-label">
            <p className="eyebrow">
              <span className="about-label-dot" />
              Um pouco sobre mim
            </p>
            <span className="about-index">MF — 2025</span>
          </div>
          <div className="about-copy">
            <h2>
              Tecnologia boa é a que
              <br />
              <span>faz sentido na vida real.</span>
            </h2>
            <p>
              Do universo dos games aos projetos acadêmicos do IFMS, gosto de
              construir soluções que aproximam pessoas e tornam tarefas mais
              simples. Este portfólio reúne projetos pessoais, colaborativos e
              atividades do curso de TADS.
            </p>
            <a
              className="about-link"
              href="https://github.com/MayssonFerro"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mais no GitHub <ArrowIcon />
            </a>
          </div>
          <span className="about-decoration" aria-hidden="true">
            +
          </span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#inicio" aria-label="Voltar ao início">
          MF<span>.</span>
        </a>
        <p>Feito com intenção por Maysson Ferro</p>
        <a
          className="footer-link"
          href="https://github.com/MayssonFerro"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowIcon />
        </a>
      </footer>
    </>
  );
}

export default App;
