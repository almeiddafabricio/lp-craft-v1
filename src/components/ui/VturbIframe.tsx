import { useEffect, useRef, useState } from "react";

type Props = {
  /** ID do player na VTurb (usado nos ids ifr_<id>, como no código de embed da VTurb) */
  playerId: string;
  /** embed.html do player */
  embedUrl: string;
  /** sdk.js da VTurb (o código de embed em iframe carrega junto) */
  sdkUrl: string;
  /** Nome acessível do vídeo */
  title: string;
  className?: string;
};

function loadScriptOnce(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  document.head.appendChild(s);
}

/**
 * Player da VTurb em iframe: roda num documento próprio, isolado da página (não divide
 * scripts com a VSL do topo). Como no código de embed da VTurb, o iframe nasce vazio e
 * recebe o endereço com `?...&vl=<url da página>`; aqui isso só acontece quando o bloco
 * chega perto da tela, para não pesar a abertura da página.
 */
export function VturbIframe({ playerId, embedUrl, sdkUrl, title, className }: Props) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState("about:blank");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = () => {
      loadScriptOnce(sdkUrl);
      setSrc(embedUrl + (location.search || "?") + "&vl=" + encodeURIComponent(location.href));
    };
    if (typeof IntersectionObserver === "undefined") {
      start();
      return;
    }
    // Começa um pouco antes de aparecer (≈1 tela), para já estar pronto na chegada
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [embedUrl, sdkUrl]);

  return (
    <iframe
      ref={ref}
      id={`ifr_${playerId}`}
      src={src}
      title={title}
      allowFullScreen
      referrerPolicy="origin"
      className={className}
      style={{ border: 0 }}
    />
  );
}
