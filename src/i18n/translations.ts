import type { Locale } from "@/server/core/domain/locale-rules";

const pt = {
  meta: {
    name: "Anne-48",
    description:
      "Portfólio de Anne S. Pinheiro Lima: projetos de backend, DevOps e infraestrutura.",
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
    credits: "Créditos dos ícones",
  },
  home: {
    title: "Anne S. Pinheiro Lima",
    subtitle: "Engenheira de Backend e DevOps",
    also: "Links:",
    cta: "Fale comigo!",
    highlights: "Destaques",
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
    highlights: "Destaques",
    stack: "Stack",
    completed: "Concluído em",
    live: "Ver online",
    openLink: "Ver código",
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
      "Me chamo Anne Szczypior Pinheiro Lima e moro em Curitiba, Paraná. Online, uso Anne48 ou Anne-48.",
      "Busco trabalho em backend e DevOps. É onde me sinto mais confortável, mas gosto de construir o produto inteiro.",
      "Sou apaixonada por resolver problemas de arquitetura e infraestrutura, principalmente quando envolvem bancos de dados, segurança e deploy. Já design visual não me empolga tanto ¯\\_(ツ)_/¯",
      "Na prática, gerencio 6 VMs e um cluster Kubernetes (k3s) para os meus próprios projetos.",
      "Também AMO documentar: escrever sobre o que estou aprendendo é a forma mais efetiva de entender de verdade. Registro como tudo foi planejado e montado, da arquitetura à infra, ao CI/CD e ao SEO.",
      "Estou em transição para a área de TI desde o início de 2026, depois de mais de 10 anos na área administrativa. Estudo Análise e Desenvolvimento de Sistemas na Faculdade Senac Portão, com conclusão prevista para julho de 2028.",
      "Este portfólio usa TypeScript com arquitetura hexagonal. As próximas linguagens que vou aprender são Go e Rust.",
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
    title: "Créditos dos ícones",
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
      "Anne S. Pinheiro Lima's portfolio: backend, DevOps and infrastructure projects.",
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
    credits: "Icon credits",
  },
  home: {
    title: "Anne S. Pinheiro Lima",
    subtitle: "Backend & DevOps Engineer",
    also: "Links:",
    cta: "Get in touch!",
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
    live: "View live",
    openLink: "View code",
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
      "My name is Anne Szczypior Pinheiro Lima and I live in Curitiba, Paraná, Brazil. Online, I go by Anne48 or Anne-48.",
      "I am looking for work in backend and DevOps. It is where I feel most at home, but I like building the whole product.",
      "I am passionate about solving architecture and infrastructure problems, especially when they involve databases, security and deployment. Visual design, on the other hand, is not really my thing ¯\\_(ツ)_/¯",
      "In practice, I manage 6 VMs and a Kubernetes (k3s) cluster for my own projects.",
      "I also LOVE documentation: writing about what I'm learning is the most effective way for me to truly understand it. I record how everything was planned and built, from architecture to infrastructure, CI/CD and SEO.",
      "I have been transitioning into tech since early 2026, after more than 10 years in administration. I study Systems Analysis and Development at Faculdade Senac Portão and expect to graduate in July 2028.",
      "This portfolio uses TypeScript with hexagonal architecture. The next languages I'm going to learn are Go and Rust.",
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
    title: "Icon credits",
    intro: "Some of the technology icons that I used come from open projects.",
    libraries: "Icon library licenses",
    author: "Author",
    license: "License",
  },
};

const translations: Record<Locale, Translations> = { pt, en };

export { translations };
export type { Translations };
