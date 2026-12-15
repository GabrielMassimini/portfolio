// Dados dos projetos. Para adicionar um projeto novo, basta acrescentar um item nesta lista.
// Os textos ficam em PT e EN aqui mesmo, junto com links, imagem e tecnologias.

export type ProjectText = {
  type: string;
  name: string;
  summary: string;
  highlights: string[];
  imageAlt: string;
};

export type Project = {
  id: string;
  image: { src: string; width: number; height: number };
  stack: string[];
  links: { demo?: string; code: string };
  text: { pt: ProjectText; en: ProjectText };
};

export const projects: Project[] = [
  {
    id: "radar-golpes",
    image: { src: "/projects/golpes-demo-mockup.jpg", width: 1600, height: 1000 },
    stack: ["Python", "FastAPI", "Pydantic", "Gemini", "n8n", "Vercel"],
    links: {
      demo: "https://radar-golpes-ia.vercel.app",
      code: "https://github.com/GabrielMassimini/radar-golpes-ia",
    },
    text: {
      pt: {
        type: "IA aplicada · Segurança",
        name: "Radar de Golpes IA",
        summary: "Analisa anúncios, mensagens e prints e devolve o risco de golpe, citando o trecho que comprova cada sinal.",
        highlights: [
          "Regras automáticas + LLM com saída estruturada (Pydantic)",
          "Prompts versionados e avaliação de prompts e modelos",
          "API em FastAPI na Vercel e bot no Telegram via n8n",
        ],
        imageAlt: "Radar de Golpes IA marcando uma mensagem como risco alto e destacando os trechos suspeitos",
      },
      en: {
        type: "Applied AI · Security",
        name: "Scam Radar AI",
        summary: "Analyzes listings, messages and screenshots and returns the scam risk, quoting the excerpt that proves each signal.",
        highlights: [
          "Automatic rules + LLM with structured output (Pydantic)",
          "Versioned prompts and prompt and model evaluation",
          "FastAPI on Vercel and a Telegram bot through n8n",
        ],
        imageAlt: "Scam Radar AI flagging a message as high risk and highlighting the suspicious parts",
      },
    },
  },
  {
    id: "radar-clipping",
    image: { src: "/projects/clipping-mockup.jpg", width: 1600, height: 1000 },
    stack: ["n8n", "Gemini", "Telegram", "Gmail", "Google Sheets"],
    links: { code: "https://github.com/GabrielMassimini/radar-clipping-ia" },
    text: {
      pt: {
        type: "Automação · Agentes de IA",
        name: "Radar Clipping IA",
        summary:
          "Clipping automático para assessoria de imprensa: 3 agentes Gemini no n8n filtram, classificam e resumem as notícias e entregam o relatório no Telegram e no e-mail, duas vezes por dia.",
        highlights: [
          "Reduziu 30 a 60 minutos diários para 2 a 7 minutos",
          "3 agentes com papéis separados: filtrar, classificar e resumir",
          "Entrega no Telegram e no e-mail, com log no Google Sheets",
        ],
        imageAlt: "Relatório de clipping entregue no Telegram",
      },
      en: {
        type: "Automation · AI agents",
        name: "Radar Clipping AI",
        summary:
          "Automated news clipping for PR teams: 3 Gemini agents in n8n filter, classify and summarize the news and deliver the report on Telegram and email, twice a day.",
        highlights: [
          "Cut 30 to 60 minutes a day down to 2 to 7 minutes",
          "3 agents with separate roles: filter, classify and summarize",
          "Delivered on Telegram and email, logged in Google Sheets",
        ],
        imageAlt: "Clipping report delivered on Telegram",
      },
    },
  },
  {
    id: "apuracao-aberta",
    image: { src: "/projects/eleicoes-mockup.jpg", width: 1600, height: 1000 },
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "MapLibre GL", "Zod", "Vitest"],
    // sem demo por enquanto: o painel ainda não foi publicado (o README do projeto diz "preencher após o deploy")
    links: { code: "https://github.com/GabrielMassimini/eleicoes-2026" },
    text: {
      pt: {
        type: "Dados · Full stack",
        name: "Apuração Aberta – Painel das Eleições 2026",
        summary: "Resultados oficiais de Presidente a deputado estadual, nos 27 estados e 5.571 municípios.",
        highlights: [
          "Pipeline que valida mais de 27 mil consultas ao TSE",
          "Mapas clicáveis e cerca de 20 mil páginas de candidatos",
          "2º turno ao vivo",
        ],
        imageAlt: "Painel Apuração Aberta com o mapa do Brasil por estado",
      },
      en: {
        type: "Data · Full stack",
        name: "Apuração Aberta – Brazil Elections 2026 Dashboard",
        summary: "Official results from President to state representatives, across all 27 states and 5,571 municipalities.",
        highlights: [
          "Pipeline that validates more than 27,000 queries to the electoral court (TSE)",
          "Clickable maps and about 20,000 candidate pages",
          "Live runoff results",
        ],
        imageAlt: "Apuração Aberta dashboard with a map of Brazil by state",
      },
    },
  },
  {
    id: "masspay",
    image: { src: "/projects/masspay-mockup.jpg", width: 1600, height: 1000 },
    stack: ["Java", "Spring Boot", "Oracle", "React", "TypeScript"],
    links: { demo: "https://gabrielmassimini.github.io/masspay/", code: "https://github.com/GabrielMassimini/masspay" },
    text: {
      pt: {
        type: "Fintech · FIAP",
        name: "MassPay – Fintech",
        summary: "Fintech fictícia do curso da FIAP: API REST em Java com Spring Boot, banco Oracle e front-end em React e TypeScript.",
        highlights: [
          "API REST em Java com Spring Boot e banco Oracle",
          "Dashboard de conta, fluxo de caixa, gastos, transações e limites",
          "Front-end em React e TypeScript",
        ],
        imageAlt: "Painel do MassPay com saldo, fluxo de caixa e distribuição de gastos",
      },
      en: {
        type: "Fintech · FIAP",
        name: "MassPay – Fintech",
        summary:
          "A fictional fintech for my FIAP course: a Java REST API with Spring Boot, an Oracle database and a React and TypeScript front end.",
        highlights: [
          "Java REST API with Spring Boot and Oracle database",
          "Account dashboard, cash flow, expenses, transactions and limits",
          "React and TypeScript front end",
        ],
        imageAlt: "MassPay dashboard with balance, cash flow and spending breakdown",
      },
    },
  },
  {
    id: "estante-games",
    image: { src: "/projects/estante-mockup.jpg", width: 1600, height: 1000 },
    stack: ["React", "TypeScript", "Tailwind", "Vite"],
    links: { demo: "https://gabrielmassimini.github.io/estante-de-games/", code: "https://github.com/GabrielMassimini/estante-de-games" },
    text: {
      pt: {
        type: "Front-end · React",
        name: "Minha Estante de Games",
        summary: "App em React e TypeScript para organizar jogos por status.",
        highlights: ["TypeScript em modo strict", "Deploy automático no GitHub Pages"],
        imageAlt: "Biblioteca de jogos da Minha Estante de Games",
      },
      en: {
        type: "Front end · React",
        name: "My Game Shelf",
        summary: "A React and TypeScript app to organize games by status.",
        highlights: ["TypeScript in strict mode", "Automatic deploy to GitHub Pages"],
        imageAlt: "Game library in My Game Shelf",
      },
    },
  },
  {
    id: "sorteador",
    image: { src: "/projects/sorteador-mockup.jpg", width: 1600, height: 1000 },
    stack: ["JavaScript", "HTML", "CSS"],
    links: { demo: "https://gabrielmassimini.github.io/sorteador-de-times/", code: "https://github.com/GabrielMassimini/sorteador-de-times" },
    text: {
      pt: {
        type: "Algoritmos · JavaScript",
        name: "Sorteador de Times",
        summary: "Monta times equilibrados por nível de habilidade.",
        highlights: ["O algoritmo guloso achou a divisão ideal em 373 de 400 cenários testados"],
        imageAlt: "Sorteador de Times mostrando dois times equilibrados após o sorteio",
      },
      en: {
        type: "Algorithms · JavaScript",
        name: "Team Picker",
        summary: "Builds balanced teams by skill level.",
        highlights: ["The greedy algorithm found the ideal split in 373 of 400 tested scenarios"],
        imageAlt: "Team Picker showing two balanced teams after a draw",
      },
    },
  },
];
