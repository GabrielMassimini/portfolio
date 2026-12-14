# Portfólio · Gabriel Massimini

Meu portfólio pessoal: um site de uma página, em português e inglês, para vagas de tecnologia (IA aplicada e cibersegurança), sem esconder que minha base é comunicação.

No topo fica um avatar 3D meu, estilizado, que segue o mouse, pisca, pula quando recebe um clique e, ao rolar a página, vira uma bolinha que acompanha a leitura e comenta cada seção.

## O que tem no site

- **Hero:** nome revelado letra por letra, título, frase de posicionamento, botões "Ver projetos" e "Baixar currículo", e o avatar 3D.
- **Números:** contadores que sobem quando entram na tela.
- **Sobre**, **O que eu faço** (IA aplicada e cibersegurança em destaque; cibersegurança marcada como "em estudo") e **Stack**, com cards que inclinam em 3D no hover.
- **Projetos:** cena de scroll horizontal fixada no computador; lista vertical no celular.
- **Trajetória:** linha do tempo que se desenha conforme a pessoa desce.
- **Fora do código** e **Contato**, com o título animado letra por letra que reage ao mouse.
- Cursor personalizado, botões magnéticos, barra de progresso de leitura, tema escuro (padrão) e claro.

## Stack

| Parte | Ferramenta |
| --- | --- |
| Base | Next.js 16 (App Router), React 19, TypeScript em modo strict |
| Estilo | Tailwind CSS 4, fontes Space Grotesk, Inter e JetBrains Mono servidas pelo próprio site |
| 3D | three.js + React Three Fiber |
| Animações | GSAP + ScrollTrigger (cenas de scroll), Lenis (scroll suave), Framer Motion (menu do celular) e CSS |
| Tema | next-themes |
| Deploy | Vercel |

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # versão de produção
npm run lint     # verificação do código
```

## Estrutura

```
src/
  app/
    (pt)/          versão em português, em "/"
    (en)/en/       versão em inglês, em "/en"
    RootShell.tsx  estrutura comum (html, fontes, tema, scroll suave, cursor) e metadados de SEO
    globals.css    cores, tema claro/escuro e animações em CSS
    robots.ts, sitemap.ts
  components/
    sections/      uma pasta por seção (Hero, Stats, About, Services, Projects, Journey, Stack, OffCode, Contact)
    hero/          cena 3D (AvatarScene), área do avatar (HeroVisual) e imagem estática
    ui/            peças reutilizáveis: Section, Button, MagneticButton, TiltCard, Chip, CountUp, RevealText...
    layout/        cabeçalho, menu do celular, rodapé
  data/
    projects.ts    dados dos projetos (textos em PT e EN, links, imagem, tecnologias)
    site.ts        e-mail, links e endereço do site
  i18n/
    pt.ts, en.ts   todos os textos do site (nada fixo no código)
  lib/
    avatar/        montagem do avatar 3D a partir do modelo base
    gsap.ts, device.ts, pointer.ts
public/
  models/boneco.glb, img/, projects/, og.jpg, curriculo-gabriel-massimini.pdf
```

Para mudar um texto, edite `src/i18n/pt.ts` e `src/i18n/en.ts`. Para adicionar um projeto, acrescente um item em `src/data/projects.ts` e o print em `public/projects/`.

## Qualidade

- **Acessibilidade:** contraste AA, navegação por teclado com link para pular ao conteúdo e foco visível. Com "reduzir movimento" ligado, o 3D, o scroll suave e as cenas pesadas ficam desligados.
- **Performance:** o 3D, o GSAP e o Lenis só são baixados quando fazem falta: o 3D depois que a página carrega, o GSAP perto das cenas de scroll e o Lenis na primeira interação. Em celular fraco, fica uma imagem estática no lugar do 3D.
- **SEO:** metadados por idioma, Open Graph com imagem de compartilhamento, sitemap, robots e `hreflang` entre as versões.

## Uso de IA

Construí este site junto com o **Claude** (Anthropic), em fases que eu aprovava uma a uma.

**O que foi meu:**
- a ideia, a estrutura das seções e a ordem delas;
- todo o conteúdo (textos, projetos, números e trajetória), tirado do meu currículo e dos meus repositórios;
- a identidade visual (azul e laranja) e as decisões de design, como o avatar sorrindo, o cabelo curto e o boneco que acompanha o scroll;
- a revisão de cada fase, os testes no navegador e a escolha do que entrava ou saía.

**No que o Claude ajudou:**
- a escrever o código das seções, das animações e da cena 3D;
- a personalizar o avatar em código (cabelo, rosto, roupa) a partir de um modelo base;
- a montar a versão em inglês dos textos;
- a revisar acessibilidade, performance e SEO.

O código foi revisado, testado e publicado por mim.

## Créditos

- Avatar 3D personalizado a partir do modelo ["BONECO"](https://sketchfab.com/3d-models/boneco-2dd8e66fe41f4a5090a35cdb320b89bf), de [DAPENHA](https://sketchfab.com/dapenha), sob licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Ideia de portfólio com avatar inspirada no portfólio de [João Mesquita](https://github.com/JhotaDev/portfolio).
