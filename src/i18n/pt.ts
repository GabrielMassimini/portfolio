// Textos em português. É o idioma padrão e define o "formato" que o inglês precisa seguir.
export const pt = {
  meta: {
    title: "Gabriel Massimini · Tecnologia | IA Aplicada e Cibersegurança",
    description:
      "Portfólio de Gabriel Massimini: IA aplicada e cibersegurança, com base em três anos de comunicação para clientes de tecnologia como Intel e Grupo OLX.",
    ogAlt: "Gabriel Massimini: avatar 3D e o título do portfólio",
  },
  a11y: {
    skip: "Pular para o conteúdo",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    toLight: "Mudar para o tema claro",
    toDark: "Mudar para o tema escuro",
    language: "Idioma",
    avatar: "Avatar 3D do Gabriel; clique para ele pular",
    progress: "Progresso de leitura",
    sections: "Seções",
    tech: "Tecnologias",
    home: "Gabriel Massimini, início",
  },
  nav: {
    about: "Sobre",
    do: "O que eu faço",
    projects: "Projetos",
    journey: "Trajetória",
    contact: "Contato",
  },
  hero: {
    kicker: "Disponível para estágio, trainee e júnior",
    name: "Gabriel Massimini",
    title: "Tecnologia | IA Aplicada e Cibersegurança",
    pitch:
      "Uso IA para automatizar processos e identificar golpes digitais, e estudo cibersegurança para construir sistemas mais seguros, com a clareza de quem passou três anos traduzindo tecnologia para pessoas.",
    ctaProjects: "Ver projetos",
    ctaCv: "Baixar currículo",
    scroll: "Role para explorar",
    bubble: "Oi! Clica em mim 👋",
    lines: ["Bora automatizar isso? ⚙️", "GG! 🎮", "Café + código ☕", "Já testou o Radar de Golpes?", "Deploy feito! 🚀"],
    home: "De volta ao início! 🏠",
    sectionLines: {
      sobre: "Da comunicação para o código!",
      "o-que-eu-faco": "IA e segurança 🔐",
      projetos: "Testa o Radar de Golpes!",
      trajetoria: "Três anos de comunicação em tech",
      stack: "Minhas ferramentas 🛠️",
      contato: "Bora conversar? 📬",
    } as Record<string, string>,
  },
  stats: {
    label: "Números",
    items: [
      { value: 3, prefix: "", suffix: " anos", text: "em comunicação atendendo clientes de tecnologia e inovação" },
      { value: 6, prefix: "", suffix: "", text: "projetos publicados no GitHub" },
      { value: 7, prefix: "2–", suffix: " min", text: "por dia numa tarefa que levava de 30 a 60 minutos, depois de automatizada com IA" },
    ],
  },
  about: {
    kicker: "Sobre",
    title: "Da comunicação para a tecnologia, sem largar o que me diferencia.",
    paragraphs: [
      "Sou formado em Comunicação (Jornalismo) pelo Mackenzie e estudo Análise e Desenvolvimento de Sistemas na FIAP, com previsão de conclusão em dezembro de 2027. Estou em transição para Tecnologia, com foco em IA aplicada e cibersegurança.",
      "Na comunicação, atendo há três anos clientes de tecnologia e inovação, como Intel e Grupo OLX, traduzindo temas técnicos para diferentes públicos. É essa ponte entre o técnico e as pessoas que eu levo para cada projeto que construo.",
    ],
    facts: [
      { k: "Formação", v: "Jornalismo · Mackenzie" },
      { k: "Estudando", v: "ADS · FIAP (dez/2027)" },
      { k: "Foco", v: "IA aplicada e cibersegurança" },
      { k: "Idiomas", v: "Português, inglês avançado, espanhol básico" },
    ],
  },
  services: {
    kicker: "O que eu faço",
    title: "Onde eu gero resultado hoje.",
    studying: "em estudo",
    items: [
      {
        id: "ai",
        title: "IA aplicada",
        text: "Engenharia de prompt, APIs de LLM, agentes e avaliação de prompts e modelos.",
        tags: ["Prompts", "LLMs", "Agentes", "Avaliação"],
      },
      {
        id: "sec",
        title: "Cibersegurança",
        text: "Redes, Linux e vulnerabilidades web (OWASP Top 10), no bootcamp DIO + Santander de IA e Cibersegurança e nos cursos da Alura. Na prática, IA aplicada à detecção de golpes no Radar de Golpes IA.",
        tags: ["Redes", "Linux", "OWASP"],
        studying: true,
      },
      {
        id: "auto",
        title: "Automação",
        text: "Fluxos que coletam, tratam e entregam informação sozinhos, com log e alertas.",
        tags: ["n8n", "APIs", "Telegram", "Google Sheets"],
      },
      {
        id: "dev",
        title: "Desenvolvimento",
        text: "Aplicações web e APIs, do front-end ao banco de dados.",
        tags: ["React", "TypeScript", "Java", "Python"],
      },
      {
        id: "comms",
        title: "Comunicação",
        text: "A ponte entre o técnico e o negócio: explicar, convencer e alinhar pessoas.",
        tags: ["Imprensa", "Porta-vozes", "Clareza"],
      },
    ],
  },
  projects: {
    kicker: "Projetos",
    title: "Coisas que construí e coloquei no ar.",
    hint: "Role para ver os próximos →",
    demo: "Ver demo",
    open: "Abrir ↗",
    code: "Código",
    highlights: "Destaques",
  },
  journey: {
    kicker: "Trajetória",
    title: "O caminho até aqui.",
    items: [
      {
        when: "2023",
        org: "Canal K – Mídia do Brasil",
        role: "Estagiário de Comunicação",
        text: "Conteúdo esportivo, roteiros e redes sociais.",
      },
      {
        when: "2024 – 2025",
        org: "Mention",
        role: "Estagiário de PR e Assessor de Imprensa Júnior",
        text: "Cerca de 35 clientes ao mesmo tempo, muitos de tecnologia, inovação e games.",
      },
      {
        when: "2025 – 2026",
        org: "Burson",
        role: "Assistente Executivo de PR · conta da Intel LatAm",
        text: "IA, machine learning, cibersegurança, cloud e edge computing; porta-vozes e eventos de tecnologia.",
      },
      {
        when: "2026 – atual",
        org: "Weber Shandwick",
        role: "Consultor de Relações Públicas · conta do Grupo OLX",
        text: "Posicionamento, imprensa, influenciadores e gestão de crise, com IA no dia a dia da equipe.",
      },
      {
        when: "2026 – 2027",
        org: "FIAP + projetos de IA",
        role: "Análise e Desenvolvimento de Sistemas",
        text: "A formação técnica caminhando junto com os projetos de IA publicados no GitHub e os estudos de cibersegurança.",
      },
    ],
  },
  stack: {
    kicker: "Stack",
    title: "Em estudo, todo dia.",
    note: 'Tudo o que está aqui eu uso nos meus projetos e sigo estudando. Nenhuma ferramenta está "pronta": a ideia é aperfeiçoar um pouco a cada dia.',
    groups: [
      { title: "IA", items: ["Claude", "OpenAI", "Gemini", "Claude Code", "Engenharia de prompt"] },
      { title: "Segurança", items: ["Redes", "Linux", "OWASP Top 10"] },
      { title: "Automação", items: ["n8n", "Make", "Zapier", "Telegram", "Google Sheets"] },
      { title: "Front-end", items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue"] },
      { title: "Back-end e banco", items: ["Java", "Spring Boot", "Python", "FastAPI", "Node.js", "SQL", "Oracle"] },
      { title: "Ferramentas", items: ["Git", "GitHub", "Vercel", "GitHub Pages"] },
    ],
  },
  offcode: {
    kicker: "Fora do código",
    text: "Gamer desde criança, apaixonado por tecnologia e movido a esporte, principalmente tênis e futebol. No fim de semana, troco a balada por família e amigos reunidos: conversa boa, muita risada e, claro, uma partida de alguma coisa.",
    chips: ["Games", "Tecnologia", "Tênis", "Futebol", "Família e amigos"],
  },
  contact: {
    kicker: "Contato",
    title: "Bora conversar?",
    text: "Estou aberto a estágio, trainee e vagas júnior em tecnologia: de IA aplicada e cibersegurança a desenvolvimento e áreas afins.",
    copy: "Copiar e-mail",
    copied: "E-mail copiado!",
    cv: "Baixar currículo",
  },
  footer: {
    made: "Feito com Next.js, TypeScript, Tailwind, GSAP e React Three Fiber.",
    credit: "Avatar 3D personalizado a partir do modelo “BONECO”, de DAPENHA (CC BY 4.0).",
  },
};

export type Dictionary = typeof pt;
