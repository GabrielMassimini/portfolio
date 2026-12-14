// Texto que aparece letra por letra (cada letra sobe e ganha opacidade, uma após a outra).
// Feito só com CSS (.reveal-text em globals.css): cada letra recebe seu índice (--i) e o atraso
// é calculado a partir dele. Sem JavaScript, então não pesa no carregamento.
// O leitor de tela lê a frase inteira (texto escondido); as letras soltas ficam ocultas para ele.
import type { CSSProperties } from "react";

export function RevealText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  let i = 0;
  const words = text.split(" ");
  return (
    <span className={`reveal-text ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      <span className="sr-only">{text}</span>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {[...w].map((ch) => (
            <span key={i} className="ch" style={{ "--i": i++ } as CSSProperties}>
              {ch}
            </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
