// Dados de contato e links usados em várias partes do site.
export const site = {
  name: "Gabriel Massimini",
  email: "gabriel.massimini13@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabriel-massimini-junqueira/",
  github: "https://github.com/GabrielMassimini",
  cv: "/curriculo-gabriel-massimini.pdf",
};

// Ordem das seções no menu (o id é a âncora na página)
export const sections = ["sobre", "o-que-eu-faco", "projetos", "trajetoria", "contato"] as const;

// Endereço público do site. Na Vercel vem sozinho (VERCEL_PROJECT_PRODUCTION_URL);
// para usar um domínio próprio, defina NEXT_PUBLIC_SITE_URL nas variáveis de ambiente.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
