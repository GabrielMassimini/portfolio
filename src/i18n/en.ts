import type { Dictionary } from "./pt";

// Textos em inglês. O tipo Dictionary garante que nenhuma chave do português fique sem tradução.
export const en: Dictionary = {
  meta: {
    title: "Gabriel Massimini · Technology | Applied AI and Cybersecurity",
    description:
      "Gabriel Massimini's portfolio: applied AI and cybersecurity, built on three years of communications for tech clients like Intel and Grupo OLX.",
    ogAlt: "Gabriel Massimini: 3D avatar and the portfolio title",
  },
  a11y: {
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    language: "Language",
    avatar: "Gabriel's 3D avatar; click to make him jump",
    progress: "Reading progress",
    sections: "Sections",
    tech: "Technologies",
    home: "Gabriel Massimini, home",
  },
  nav: {
    about: "About",
    do: "What I do",
    projects: "Projects",
    journey: "Journey",
    contact: "Contact",
  },
  hero: {
    kicker: "Open to internship, trainee and junior roles",
    name: "Gabriel Massimini",
    title: "Technology | Applied AI and Cybersecurity",
    pitch:
      "I use AI to automate processes and spot online scams, and I study cybersecurity to build safer systems, with the clarity of someone who spent three years translating technology for people.",
    ctaProjects: "See projects",
    ctaCv: "Download résumé",
    scroll: "Scroll to explore",
    bubble: "Hi! Click me 👋",
    lines: ["Shall we automate that? ⚙️", "GG! 🎮", "Coffee + code ☕", "Tried the Scam Radar yet?", "Shipped it! 🚀"],
    home: "Back home! 🏠",
    sectionLines: {
      sobre: "From comms to code!",
      "o-que-eu-faco": "AI and security 🔐",
      projetos: "Try the Scam Radar!",
      trajetoria: "Three years of tech comms",
      stack: "My toolbox 🛠️",
      contato: "Let's talk? 📬",
    },
  },
  stats: {
    label: "Numbers",
    items: [
      { value: 3, prefix: "", suffix: " years", text: "in communications for technology and innovation clients" },
      { value: 6, prefix: "", suffix: "", text: "projects published on GitHub" },
      { value: 7, prefix: "2–", suffix: " min", text: "a day on a task that used to take 30 to 60 minutes, after automating it with AI" },
    ],
  },
  about: {
    kicker: "About",
    title: "From communications to technology, keeping what sets me apart.",
    paragraphs: [
      "I have a degree in Communications (Journalism) from Mackenzie and I'm studying Systems Analysis and Development at FIAP, graduating in December 2027. I'm moving into technology, focused on applied AI and cybersecurity.",
      "In communications, I've spent three years serving technology and innovation clients such as Intel and Grupo OLX, translating technical topics for different audiences. That bridge between the technical side and people is what I bring to every project I build.",
    ],
    facts: [
      { k: "Degree", v: "Journalism · Mackenzie" },
      { k: "Studying", v: "Systems Analysis · FIAP (Dec/2027)" },
      { k: "Focus", v: "Applied AI and cybersecurity" },
      { k: "Languages", v: "Portuguese, advanced English, basic Spanish" },
    ],
  },
  services: {
    kicker: "What I do",
    title: "Where I deliver results today.",
    studying: "studying",
    items: [
      {
        id: "ai",
        title: "Applied AI",
        text: "Prompt engineering, LLM APIs, agents and prompt and model evaluation.",
        tags: ["Prompts", "LLMs", "Agents", "Evaluation"],
      },
      {
        id: "sec",
        title: "Cybersecurity",
        text: "Networking, Linux and web vulnerabilities (OWASP Top 10), through the DIO + Santander AI and Cybersecurity bootcamp and Alura courses. In practice, AI applied to scam detection in Scam Radar AI.",
        tags: ["Networking", "Linux", "OWASP"],
        studying: true,
      },
      {
        id: "auto",
        title: "Automation",
        text: "Workflows that collect, process and deliver information on their own, with logs and alerts.",
        tags: ["n8n", "APIs", "Telegram", "Google Sheets"],
      },
      {
        id: "dev",
        title: "Development",
        text: "Web apps and APIs, from the front end to the database.",
        tags: ["React", "TypeScript", "Java", "Python"],
      },
      {
        id: "comms",
        title: "Communication",
        text: "The bridge between tech and business: explaining, persuading and aligning people.",
        tags: ["Press", "Spokespeople", "Clarity"],
      },
    ],
  },
  projects: {
    kicker: "Projects",
    title: "Things I built and shipped.",
    hint: "Keep scrolling for more →",
    demo: "Live demo",
    open: "Open ↗",
    code: "Code",
    highlights: "Highlights",
  },
  journey: {
    kicker: "Journey",
    title: "How I got here.",
    items: [
      { when: "2023", org: "Canal K – Mídia do Brasil", role: "Communications Intern", text: "Sports content, scripts and social media." },
      {
        when: "2024 – 2025",
        org: "Mention",
        role: "PR Intern and Junior Press Officer",
        text: "Around 35 clients at once, many in technology, innovation and gaming.",
      },
      {
        when: "2025 – 2026",
        org: "Burson",
        role: "Executive PR Assistant · Intel LatAm account",
        text: "AI, machine learning, cybersecurity, cloud and edge computing; spokespeople and tech events.",
      },
      {
        when: "2026 – present",
        org: "Weber Shandwick",
        role: "Public Relations Consultant · Grupo OLX account",
        text: "Positioning, press, influencers and crisis management, with AI in the team's daily work.",
      },
      {
        when: "2026 – 2027",
        org: "FIAP + AI projects",
        role: "Systems Analysis and Development",
        text: "Technical education moving alongside the AI projects published on GitHub and cybersecurity studies.",
      },
    ],
  },
  stack: {
    kicker: "Stack",
    title: "Studying, every day.",
    note: 'I use everything here in my projects and I\'m still studying all of it. No tool is ever "done": the idea is to get a little better every day.',
    groups: [
      { title: "AI", items: ["Claude", "OpenAI", "Gemini", "Claude Code", "Prompt engineering"] },
      { title: "Security", items: ["Networking", "Linux", "OWASP Top 10"] },
      { title: "Automation", items: ["n8n", "Make", "Zapier", "Telegram", "Google Sheets"] },
      { title: "Front end", items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue"] },
      { title: "Back end and database", items: ["Java", "Spring Boot", "Python", "FastAPI", "Node.js", "SQL", "Oracle"] },
      { title: "Tools", items: ["Git", "GitHub", "Vercel", "GitHub Pages"] },
    ],
  },
  offcode: {
    kicker: "Off the code",
    text: "A gamer since I was a kid, passionate about tech and fueled by sports, especially tennis and soccer. On weekends I'd rather skip the club for family and friends: good conversation, lots of laughs and, of course, a match of something.",
    chips: ["Games", "Tech", "Tennis", "Soccer", "Family & friends"],
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk?",
    text: "I'm open to internships, trainee programs and junior roles in tech: from applied AI and cybersecurity to development and related fields.",
    copy: "Copy email",
    copied: "Email copied!",
    cv: "Download résumé",
  },
  footer: {
    made: "Built with Next.js, TypeScript, Tailwind, GSAP and React Three Fiber.",
    credit: "3D avatar customized from the “BONECO” model by DAPENHA (CC BY 4.0).",
  },
};
