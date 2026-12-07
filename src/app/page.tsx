"use client";

import { useEffect, useState } from "react";
import { experience, projects, type Language } from "@/data/portfolio";

const copy = {
  pt: {
    brandLabel: "Bruno Leite — início",
    navLabel: "Navegação principal",
    nav: [
      { href: "#sobre", label: "Sobre" },
      { href: "#projetos", label: "Projetos" },
      { href: "#trajetoria", label: "Trajetória" },
      { href: "#contato", label: "Contato" },
    ],
    location: "São Paulo, Brasil",
    status: "Desenvolvedor Full Stack em formação",
    heroDescription:
      "Sou Bruno, estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor em formação. Uno experiência em operações financeiras à construção de aplicações web.",
    projectsCta: "Conheça meus projetos",
    githubCta: "GitHub",
    focusLabel: "FOCO ATUAL",
    focusTitle: "Construindo a próxima etapa",
    focusText:
      "Estudando desenvolvimento Back-End e criando projetos para transformar aprendizado em prática.",
    focusTags: ["Full Stack", "Back-End", "Aprendizado contínuo"],
    aboutEyebrow: "QUEM SOU",
    aboutTitle: "Experiência de negócio. Curiosidade de desenvolvedor.",
    aboutLead:
      "Minha trajetória começou em operações, atendimento e serviços financeiros — ambientes onde entender processos, dados e pessoas faz diferença.",
    aboutText:
      "Hoje, curso Análise e Desenvolvimento de Sistemas e aplico esse repertório na criação de soluções web. Gosto de investigar problemas, organizar regras de negócio e construir aplicações úteis, do banco de dados à interface.",
    aboutNote: "ADS · 4º semestre · conclusão prevista em julho de 2027",
    skillsEyebrow: "CAIXA DE FERRAMENTAS",
    skillsTitle: "Tecnologias e fundamentos",
    skillsDescription:
      "Conhecimentos em evolução, aplicados em estudos e projetos práticos.",
    skillGroups: [
      {
        title: "Desenvolvimento web",
        items: ["JavaScript", "HTML5", "CSS3", "PHP"],
      },
      {
        title: "Back-End & dados",
        items: ["Python", "Java", "MySQL", "SQL", "Spring Boot"],
      },
      {
        title: "Ferramentas",
        items: ["Git", "GitHub", "Power BI", "Excel"],
      },
      {
        title: "Fundamentos",
        items: ["Lógica", "POO", "Estruturas de dados", "APIs"],
      },
    ],
    projectsEyebrow: "FEITO COM CURIOSIDADE",
    projectsTitle: "Projetos em construção",
    projectsDescription:
      "Cada projeto é uma oportunidade de praticar, experimentar e evoluir.",
    repository: "Repositório",
    demo: "Ver projeto",
    journeyEyebrow: "DE ONDE VENHO",
    journeyTitle: "Uma trajetória que conecta áreas",
    journeyDescription:
      "Experiências em operações me ensinaram a olhar para os problemas antes de escrever a solução.",
    education: "Formação",
    degree: "Análise e Desenvolvimento de Sistemas",
    school: "Universidade Anhanguera · São Paulo",
    degreePeriod: "4º semestre · previsão: jul/2027",
    coursework:
      "Engenharia de software, modelagem de dados, estruturas de dados, lógica de programação e arquitetura web.",
    experience: "Experiência profissional",
    language: "Idiomas",
    englishLevel: "Inglês intermediário superior (B1)",
    englishNote: "Leitura de documentação técnica, APIs e fóruns de programação.",
    contactEyebrow: "VAMOS CONVERSAR",
    contactTitle: "Sempre aberto a aprender e criar.",
    contactDescription:
      "Acompanhe meus projetos ou conecte-se comigo para trocar ideias sobre tecnologia.",
    connectGithub: "Acompanhe no GitHub",
    connectLinkedin: "Conecte-se no LinkedIn",
    footer: "Feito por Bruno Leite",
    backToTop: "Voltar ao topo",
  },
  en: {
    brandLabel: "Bruno Leite — home",
    navLabel: "Main navigation",
    nav: [
      { href: "#sobre", label: "About" },
      { href: "#projetos", label: "Projects" },
      { href: "#trajetoria", label: "Journey" },
      { href: "#contato", label: "Contact" },
    ],
    location: "São Paulo, Brazil",
    status: "Full Stack Developer in training",
    heroDescription:
      "I’m Bruno, an Information Systems student and developer in training. I bring financial operations experience into the way I build web applications.",
    projectsCta: "Explore my projects",
    githubCta: "GitHub",
    focusLabel: "CURRENT FOCUS",
    focusTitle: "Building my next chapter",
    focusText:
      "Learning Back-End development and creating projects that turn knowledge into practice.",
    focusTags: ["Full Stack", "Back-End", "Always learning"],
    aboutEyebrow: "A LITTLE ABOUT ME",
    aboutTitle: "Business experience. A developer’s curiosity.",
    aboutLead:
      "My career began in operations, customer support, and financial services—environments where understanding processes, data, and people matters.",
    aboutText:
      "I’m now studying Information Systems and bringing that perspective into web development. I enjoy investigating problems, organizing business rules, and building useful applications—from the database to the interface.",
    aboutNote: "Information Systems · 4th semester · expected July 2027",
    skillsEyebrow: "TOOLKIT",
    skillsTitle: "Technologies & fundamentals",
    skillsDescription:
      "Growing skills applied through study and hands-on projects.",
    skillGroups: [
      {
        title: "Web development",
        items: ["JavaScript", "HTML5", "CSS3", "PHP"],
      },
      {
        title: "Back-End & data",
        items: ["Python", "Java", "MySQL", "SQL", "Spring Boot"],
      },
      {
        title: "Tools",
        items: ["Git", "GitHub", "Power BI", "Excel"],
      },
      {
        title: "Fundamentals",
        items: ["Programming logic", "OOP", "Data structures", "APIs"],
      },
    ],
    projectsEyebrow: "BUILT WITH CURIOSITY",
    projectsTitle: "Projects in progress",
    projectsDescription:
      "Every project is a chance to practice, experiment, and grow.",
    repository: "Repository",
    demo: "Live project",
    journeyEyebrow: "MY BACKGROUND",
    journeyTitle: "A journey across disciplines",
    journeyDescription:
      "Operations taught me to understand the problem before writing the solution.",
    education: "Education",
    degree: "Information Systems",
    school: "Anhanguera University · São Paulo",
    degreePeriod: "4th semester · expected: Jul 2027",
    coursework:
      "Software engineering, data modeling, data structures, programming logic, and web architecture.",
    experience: "Professional experience",
    language: "Languages",
    englishLevel: "Upper-intermediate English (B1)",
    englishNote: "Reading technical documentation, APIs, and programming forums.",
    contactEyebrow: "LET’S CONNECT",
    contactTitle: "Always ready to learn and build.",
    contactDescription:
      "Follow my projects or connect with me to talk about technology.",
    connectGithub: "Follow on GitHub",
    connectLinkedin: "Connect on LinkedIn",
    footer: "Made by Bruno Leite",
    backToTop: "Back to top",
  },
} as const;

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "icon icon-diagonal" : "icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5.5 14.5 14 6m0 0H7m7 0v7" />
      ) : (
        <path d="M3.5 10h12m0 0-5-5m5 5-5 5" />
      )}
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.35 2.5 3.78 1.76.1-.73.39-1.22.7-1.5-2.48-.28-5.08-1.24-5.08-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.43 3.04-1.14 3.04-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.98 0 4.27-2.6 5.21-5.09 5.49.4.34.75 1.02.75 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("pt");
  const text = copy[language];

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label={text.brandLabel}>
            <span className="brand-mark">BL</span>
            <span className="brand-name">Bruno Leite<span>.</span></span>
          </a>

          <nav className="main-nav" aria-label={text.navLabel}>
            {text.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="language-switch" aria-label="Language">
            <button
              type="button"
              onClick={() => setLanguage("pt")}
              aria-pressed={language === "pt"}
            >
              PT
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              {text.location}
            </p>
            <h1>
              {language === "pt" ? (
                <>
                  Código com <span>propósito.</span>
                  <br />
                  Soluções com contexto.
                </>
              ) : (
                <>
                  Purposeful <span>code.</span>
                  <br />
                  Thoughtful solutions.
                </>
              )}
            </h1>
            <p className="hero-description">{text.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">
                {text.projectsCta}
                <ArrowIcon />
              </a>
              <a
                className="button button-quiet"
                href="https://github.com/10BrunoLeite"
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon />
                {text.githubCta}
                <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-meta">
              <span className="meta-line" />
              <span>{text.status}</span>
            </div>
          </div>

          <div className="hero-art" aria-label={text.focusTitle}>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-card-top">
                <span className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="profile-card-label">PROFILE / 001</span>
              </div>
              <div className="profile-monogram">BL<span>_</span></div>
              <div className="profile-card-bottom">
                <div>
                  <p className="profile-name">Bruno Pereira Leite</p>
                  <p className="profile-role">{text.status}</p>
                </div>
                <span className="profile-signal" aria-hidden="true">↗</span>
              </div>
            </div>
            <div className="focus-card">
              <span className="focus-kicker">{text.focusLabel}</span>
              <h2>{text.focusTitle}</h2>
              <p>{text.focusText}</p>
              <div className="focus-tags">
                {text.focusTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <span className="art-coordinate coordinate-one" aria-hidden="true">23°32&apos;S</span>
            <span className="art-coordinate coordinate-two" aria-hidden="true">46°38&apos;W</span>
          </div>
        </div>
      </section>

      <section className="section-shell about-section" id="sobre">
        <div className="container about-layout">
          <div className="section-heading">
            <p className="eyebrow">{text.aboutEyebrow}</p>
            <h2>{text.aboutTitle}</h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">{text.aboutLead}</p>
            <p className="body-copy">{text.aboutText}</p>
            <div className="education-note">
              <span className="note-mark">↗</span>
              <span>{text.aboutNote}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell skills-section" id="competencias">
        <div className="container">
          <div className="section-heading section-heading-wide">
            <div>
              <p className="eyebrow">{text.skillsEyebrow}</p>
              <h2>{text.skillsTitle}</h2>
            </div>
            <p className="section-description">{text.skillsDescription}</p>
          </div>
          <div className="skills-grid">
            {text.skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell projects-section" id="projetos">
        <div className="container">
          <div className="section-heading section-heading-wide">
            <div>
              <p className="eyebrow">{text.projectsEyebrow}</p>
              <h2>{text.projectsTitle}</h2>
            </div>
            <p className="section-description">{text.projectsDescription}</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.id}>
                <div className={`project-visual visual-${project.visual}`}>
                  <div className="visual-topline">
                    <span>{project.category[language]}</span>
                    <span>0{index + 1} / 0{projects.length}</span>
                  </div>
                  <div className="visual-content">
                    <span className="visual-symbol" aria-hidden="true">
                      {project.symbol}
                    </span>
                    <span className="visual-name">{project.shortTitle}</span>
                  </div>
                  <span className="visual-orbit" aria-hidden="true" />
                </div>
                <div className="project-content">
                  <div className="project-title-row">
                    <h3>{project.title[language]}</h3>
                    <ArrowIcon diagonal />
                  </div>
                  <p>{project.description[language]}</p>
                  <div className="project-stack">
                    {project.stack[language].map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  {(project.repository || project.demo) && (
                    <div className="project-links">
                      {project.repository && (
                        <a href={project.repository} target="_blank" rel="noreferrer">
                          {text.repository}
                          <ArrowIcon diagonal />
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          {text.demo}
                          <ArrowIcon diagonal />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell journey-section" id="trajetoria">
        <div className="container">
          <div className="section-heading section-heading-wide">
            <div>
              <p className="eyebrow">{text.journeyEyebrow}</p>
              <h2>{text.journeyTitle}</h2>
            </div>
            <p className="section-description">{text.journeyDescription}</p>
          </div>

          <div className="journey-grid">
            <article className="journey-panel education-panel">
              <p className="panel-label">{text.education}</p>
              <div className="education-symbol" aria-hidden="true">∑</div>
              <h3>{text.degree}</h3>
              <p className="journey-place">{text.school}</p>
              <p className="journey-period">{text.degreePeriod}</p>
              <p className="coursework">{text.coursework}</p>
              <div className="language-card">
                <span className="language-mark">EN</span>
                <div>
                  <h4>{text.language}</h4>
                  <p>{text.englishLevel}</p>
                  <span>{text.englishNote}</span>
                </div>
              </div>
            </article>

            <article className="journey-panel experience-panel">
              <p className="panel-label">{text.experience}</p>
              <div className="timeline">
                {experience.map((item, index) => (
                  <div className="timeline-item" key={`${item.company}-${item.period.pt}`}>
                    <span className="timeline-marker" aria-hidden="true" />
                    <div className="timeline-header">
                      <div>
                        <h3>{item.company}</h3>
                        <p>{item.role[language]}</p>
                      </div>
                      <span className="timeline-period">{item.period[language]}</span>
                    </div>
                    <p className="timeline-description">{item.description[language]}</p>
                    {index < experience.length - 1 && (
                      <span className="timeline-line" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-shell contact-section" id="contato">
        <div className="container contact-panel">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-copy">
            <p className="eyebrow">{text.contactEyebrow}</p>
            <h2>{text.contactTitle}</h2>
            <p>{text.contactDescription}</p>
          </div>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href="https://github.com/10BrunoLeite"
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon />
              {text.connectGithub}
              <ArrowIcon diagonal />
            </a>
            <a
              className="button button-outline"
              href="https://www.linkedin.com/in/bruno-leite-485415151/"
              target="_blank"
              rel="noreferrer"
            >
              {text.connectLinkedin}
              <ArrowIcon diagonal />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#inicio">BL<span>.</span></a>
          <p>{text.footer}</p>
          <a className="back-to-top" href="#inicio">
            {text.backToTop}
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
