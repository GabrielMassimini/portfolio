import { preload } from "react-dom";

// Imagem estática do avatar (decorativa: o nome já está no título), desenhada como fundo em CSS
// (.avatar-still em globals.css): versão pequena no celular e maior no computador, ambas em WebP
// e pré-carregadas com prioridade alta para aparecer junto com o texto.
export function AvatarPicture() {
  preload("/img/avatar-sm.webp", { as: "image", fetchPriority: "high", type: "image/webp", media: "(max-width: 1023px)" });
  preload("/img/avatar.webp", { as: "image", fetchPriority: "high", type: "image/webp", media: "(min-width: 1024px)" });
  return <div className="avatar-still absolute inset-0" aria-hidden="true" />;
}
