import type { Locale } from "@/server/core/domain/locale-rules";

const pt = {
  meta: {
    name: "Anne-48",
    description:
      "Portfólio de Anne S. Pinheiro Lima: projetos, side-quests e tecnologias.",
  },
  nav: {
    home: "Início",
    projects: "Projetos",
    sideQuests: "Side-quests",
    explore: "Explorar",
    about: "Sobre",
    contact: "Contato",
  },
  footer: {
    madeBy: "Feito por Anne S. Pinheiro Lima",
    credits: "Crédito Ícones",
  },
  home: {
    title: "Anne S. Pinheiro Lima",
    subtitle: "Backend Developer & Systems Architecture Enthusiast",
    also: "Links:",
    cta: "Fale Comigo!",
    highlights: "Highlights",
  },
  skills: {
    title: "Tech Stack",
    groups: {
      languages: "Linguagens",
      frameworks: "Frameworks",
      database: "Databases",
      infra: "Infra & DevOps",
      tools: "Tools",
    },
  },
  projects: {
    title: "Projetos",
    subtitle: "",
  },
  sideQuests: {
    title: "Side-quests",
    subtitle: "Projetos menores",
  },
  project: {
    status: {
      completed: "Concluído",
      in_progress: "Em andamento",
      planned: "Planejado",
      ongoing: "Contínuo",
    },
    layers: {
      frontend: "Frontend",
      backend: "Backend",
      database: "Database",
      infra: "Infra",
    },
    highlights: "Highlights",
    stack: "Stack",
    completed: "Concluído em",
    live: "Checar online",
    openLink: "Checar código",
  },
  explore: {
    title: "Explorar",
    subtitle: "Filtre projetos por tecnologia",
    kind: "Tipo:",
    allKinds: "Todos",
    match: "Mostrar projetos com",
    or: "qualquer uma das tags",
    and: "todas as tags",
    clear: "Limpar filtros",
    empty: "Nenhum projeto encontrado com essas tags",
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Me chamo Anne Szczypior Pinheiro Lima, online eu utilizo a tag Anne48 ou Anne-48. Moro atualmente em Curitiba, Paraná.",
      "Estou em transição de carreira para a área de TI desde o início de 2026, depois de mais de 10 anos trabalhando na área administrativa.",
      "Sou estudante de Análise e Desenvolvimento de Sistemas na Faculdade Senac Portão, em Curitiba, com previsão de conclusão em julho de 2028.",
      "Estou em busca de trabalho como desenvolvedora backend. É onde me sinto mais confortável, mas gosto de construir o produto inteiro.",
      "Sou completamente apaixonada por resolver problemas de arquitetura e infraestrutura, principalmente quando envolve bancos de dados, segurança e deploy. Em contrapartida, não me empolgo tanto com design visual ¯\\_(ツ)_/¯",
      "EU também AMO documentar: escrever sobre o que estou aprendendo é a forma mais efetiva de entender de verdade com o que estou mexendo. Registrar como tudo foi planejado e montado, desde a decisão de arquitetura, passando pela infra e pelo CI/CD, até o SEO, é parte intrínseca do meu processo.",
      "Este portfólio usa TypeScript com arquitetura hexagonal. Também estão nos planos estudos e projetos em Java com Spring Boot.",
    ],
  },
  contact: {
    title: "Contato",
    subtitle: "Me envie uma mensagem!",
    name: "Nome",
    email: "E-mail",
    message: "Mensagem",
    send: "Enviar",
    sending: "Enviando...",
    sentText: "Obrigada pelo contato! Respondo assim que possível",
    close: "Fechar",
    status: {
      ok: "Mensagem enviada!",
      invalid: "Confira os campos e tente novamente",
      captcha: "Erro de captcha, tente novamente",
      error: "Erro, tente novamente mais tarde",
    },
  },
  credits: {
    title: "Crédito Ícones",
    intro:
      "Alguns ícones das tecnologias que utilizei vêm de projetos abertos.",
    libraries: "Licenças das bibliotecas de ícones",
    author: "Autor",
    license: "Licença",
  },
};

type Translations = typeof pt;

const en: Translations = {
  meta: {
    name: "Anne-48",
    description:
      "Anne S. Pinheiro Lima's portfolio: projects, side quests and tech.",
  },
  nav: {
    home: "Home",
    projects: "Projects",
    sideQuests: "Side-quests",
    explore: "Explore",
    about: "About",
    contact: "Contact",
  },
  footer: {
    madeBy: "Made by Anne S. Pinheiro Lima",
    credits: "Icon Credits",
  },
  home: {
    title: "Anne S. Pinheiro Lima",
    subtitle: "Backend Developer & Systems Architecture Enthusiast",
    also: "Links:",
    cta: "Get in Touch!",
    highlights: "Highlights",
  },
  skills: {
    title: "Tech Stack",
    groups: {
      languages: "Languages",
      frameworks: "Frameworks",
      database: "Databases",
      infra: "Infra & DevOps",
      tools: "Tools",
    },
  },
  projects: {
    title: "Projects",
    subtitle: "",
  },
  sideQuests: {
    title: "Side-quests",
    subtitle: "Smaller projects",
  },
  project: {
    status: {
      completed: "Completed",
      in_progress: "In progress",
      planned: "Planned",
      ongoing: "Ongoing",
    },
    layers: {
      frontend: "Frontend",
      backend: "Backend",
      database: "Database",
      infra: "Infra",
    },
    highlights: "Highlights",
    stack: "Stack",
    completed: "Completed on",
    live: "Check it live",
    openLink: "Check the code",
  },
  explore: {
    title: "Explore",
    subtitle: "Filter projects by technology",
    kind: "Type:",
    allKinds: "All",
    match: "Show projects with",
    or: "any of the tags",
    and: "all of the tags",
    clear: "Clear filters",
    empty: "No projects found with these tags",
  },
  about: {
    title: "About",
    paragraphs: [
      "My name is Anne Szczypior Pinheiro Lima, and online I go by Anne48 or Anne-48. I currently live in Curitiba, Paraná, Brazil.",
      "I have been transitioning into tech since early 2026, after more than 10 years working in administration.",
      "I study Systems Analysis and Development at Faculdade Senac Portão in Curitiba, and I expect to graduate in July 2028.",
      "I am looking for work as a backend developer. It is where I feel most at home, but I like building the whole product. ",
      "I am really passionate about solving architecture and infrastructure problems, especially when it involves databases, security and deployment. In contrast, I'm not that keen on visual design ¯\\_(ツ)_/¯",
      "I also LOVE documentation: writing about what I'm learning is the most effective way for me to truly understand what I'm working with. Recording how everything was planned, built and set up, from the architecture decisions, through infrastructure and CI/CD, to SEO, is an intrinsic part of my process.",
      "This portfolio uses TypeScript with hexagonal architecture. Studies and projects in Java with Spring Boot are also planned.",
    ],
  },
  contact: {
    title: "Contact",
    subtitle: "Send me a message!",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send",
    sending: "Sending...",
    sentText: "Thanks for reaching out! I'll reply as soon as I can",
    close: "Close",
    status: {
      ok: "Message sent!",
      invalid: "Check the fields and try again",
      captcha: "Captcha error, please try again",
      error: "Error, please try again later",
    },
  },
  credits: {
    title: "Icon Credits",
    intro: "Some of the technology icons that I used come from open projects.",
    libraries: "Icon library licenses",
    author: "Author",
    license: "License",
  },
};

const translations: Record<Locale, Translations> = { pt, en };

export { translations };
export type { Translations };
