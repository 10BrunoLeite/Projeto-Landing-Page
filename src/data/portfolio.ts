export type Language = "pt" | "en";

type Translation = Record<Language, string>;

type Project = {
  id: string;
  title: Translation;
  category: Translation;
  description: Translation;
  stack: Record<Language, string[]>;
  repository?: string;
  demo?: string;
  visual: string;
  symbol: string;
  shortTitle: string;
};

type Experience = {
  company: string;
  role: Translation;
  period: Translation;
  description: Translation;
};

export const projects: Project[] = [
  {
    id: "ticketing-system",
    title: {
      pt: "Sistema de registro de chamados",
      en: "Support ticket registration system",
    },
    category: { pt: "Projeto acadêmico", en: "Academic project" },
    description: {
      pt: "Aplicação web para organizar chamados e automatizar fluxos de suporte, com regras de negócio e operações de cadastro, consulta e atualização.",
      en: "A web application to organize support tickets and automate workflows, with business rules and create, read, and update operations.",
    },
    stack: {
      pt: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
      en: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    },
    visual: "ticket",
    symbol: "↗",
    shortTitle: "SUPPORT / FLOW",
  },
  {
    id: "payroll-js",
    title: {
      pt: "Demonstrativo de pagamento",
      en: "Payroll statement",
    },
    category: { pt: "Projeto pessoal", en: "Personal project" },
    description: {
      pt: "Projeto em JavaScript para praticar a construção de uma interface de demonstrativo de pagamento.",
      en: "A JavaScript project to practice building a payroll statement interface.",
    },
    stack: {
      pt: ["JavaScript", "HTML", "CSS"],
      en: ["JavaScript", "HTML", "CSS"],
    },
    repository: "https://github.com/10BrunoLeite/Demonstrativo-de-Pagamento-JS",
    visual: "payroll",
    symbol: "R$",
    shortTitle: "PAYROLL.JS",
  },
  {
    id: "payroll-python",
    title: {
      pt: "Demonstrativo de pagamento em Python",
      en: "Payroll statement in Python",
    },
    category: { pt: "Projeto pessoal", en: "Personal project" },
    description: {
      pt: "Exercício de programação em Python baseado em demonstrativo de pagamento.",
      en: "A Python programming exercise based on a payroll statement.",
    },
    stack: { pt: ["Python"], en: ["Python"] },
    repository: "https://github.com/10BrunoLeite/Demonstrativo-py",
    visual: "python",
    symbol: "{ }",
    shortTitle: "PAYROLL.PY",
  },
  {
    id: "student-records",
    title: {
      pt: "Consulta de alunos e médias",
      en: "Student records and grades",
    },
    category: { pt: "Prática de lógica", en: "Programming practice" },
    description: {
      pt: "Exercício em Python com consulta de alunos, validação de senha, funções, listas, dicionários e cálculo de médias.",
      en: "A Python exercise featuring student lookup, password validation, functions, lists, dictionaries, and grade averages.",
    },
    stack: {
      pt: ["Python", "Lógica", "Estruturas de dados"],
      en: ["Python", "Programming logic", "Data structures"],
    },
    repository: "https://github.com/10BrunoLeite/password_verify",
    visual: "logic",
    symbol: "01",
    shortTitle: "STUDENT.DB",
  },
  {
    id: "world-news",
    title: {
      pt: "Projeto Notícias do Mundo",
      en: "World News website",
    },
    category: { pt: "Projeto web", en: "Web project" },
    description: {
      pt: "Site fictício de notícias com páginas para diferentes editorias e navegação entre conteúdos.",
      en: "A fictional news website with pages for different topics and navigation between articles.",
    },
    stack: { pt: ["HTML5", "CSS3"], en: ["HTML5", "CSS3"] },
    repository: "https://github.com/10BrunoLeite/Projeto-Noticias-do-Mundo",
    demo: "https://brunopereiraleite.github.io/Projeto-Noticias-do-Mundo/",
    visual: "news",
    symbol: "N°",
    shortTitle: "WORLD / NEWS",
  },
  {
    id: "telecom-website",
    title: {
      pt: "Site modelo de empresa Telecom",
      en: "Telecom company website concept",
    },
    category: { pt: "Projeto web", en: "Web project" },
    description: {
      pt: "Site fictício para uma empresa de telecomunicações, criado para praticar estruturação e estilo de páginas web.",
      en: "A fictional telecom company website created to practice structuring and styling web pages.",
    },
    stack: { pt: ["HTML5", "CSS3"], en: ["HTML5", "CSS3"] },
    repository: "https://github.com/10BrunoLeite/Projeto-Telecom-2017",
    visual: "telecom",
    symbol: "⌁",
    shortTitle: "TELECOM / WEB",
  },
];

export const experience: Experience[] = [
  {
    company: "NeoHype",
    role: {
      pt: "Assistente de BackOffice · Operação Renault",
      en: "Back Office Assistant · Renault Operations",
    },
    period: { pt: "Jul 2026 — atual", en: "Jul 2026 — Present" },
    description: {
      pt: "Validação de regras de frotas corporativas, acompanhamento sistêmico de pedidos e alinhamento de fluxos operacionais.",
      en: "Validating corporate fleet rules, tracking orders in internal systems, and coordinating operational workflows.",
    },
  },
  {
    company: "Concentrix",
    role: {
      pt: "Agente de Atendimento · Banco24Horas",
      en: "Customer Support Agent · Banco24Horas",
    },
    period: { pt: "Mar 2026 — Jun 2026", en: "Mar 2026 — Jun 2026" },
    description: {
      pt: "Suporte técnico e operacional a infraestruturas de autoatendimento financeiro e sistemas corporativos.",
      en: "Technical and operational support for self-service banking infrastructure and corporate systems.",
    },
  },
  {
    company: "PicPay",
    role: {
      pt: "Analista de Relacionamento N1 · Cartões & Backoffice",
      en: "Customer Relations Analyst N1 · Cards & Back Office",
    },
    period: { pt: "Nov 2023 — Out 2025", en: "Nov 2023 — Oct 2025" },
    description: {
      pt: "Análise de dados transacionais e suporte a regras de negócio financeiras em sistemas internos de alta criticidade.",
      en: "Analyzed transaction data and supported financial business rules in high-criticality internal systems.",
    },
  },
  {
    company: "Concentrix",
    role: {
      pt: "Operações Shopee · Team Leader a partir de dez/2021",
      en: "Shopee Operations · Team Leader from Dec 2021",
    },
    period: { pt: "Jan 2021 — Jun 2022", en: "Jan 2021 — Jun 2022" },
    description: {
      pt: "Gestão de equipe, acompanhamento de indicadores via Power BI e condução de melhorias em processos internos.",
      en: "Led a team, monitored performance metrics in Power BI, and drove improvements to internal processes.",
    },
  },
  {
    company: "99 · Orbitall / Stefanini",
    role: {
      pt: "Analista de Relacionamento e Atendimento",
      en: "Customer Relations and Support Analyst",
    },
    period: { pt: "Nov 2017 — Out 2019", en: "Nov 2017 — Oct 2019" },
    description: {
      pt: "Suporte técnico multicanal, reporte de falhas de sistemas e identificação de melhorias nos fluxos de usuários.",
      en: "Provided multichannel technical support, reported system issues, and identified improvements to user workflows.",
    },
  },
];
