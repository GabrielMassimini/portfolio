// Barra fina no topo da tela que enche conforme a pessoa lê a página.
// Feita só com CSS (animação ligada ao scroll), sem nenhum JavaScript; veja .reading-progress em globals.css.
export function ReadingProgress() {
  return <div className="reading-progress" aria-hidden="true" />;
}
