"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    VLibras: any;
  }
}

export default function VLibras() {
  useEffect(() => {
    // se já carregou o script antes, evita duplicar
    if (window.VLibras) return;

    const script = document.createElement("script");
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;

    script.onload = () => {
      // Inicializa o widget
      if (window.VLibras) {
        new window.VLibras.Widget("https://vlibras.gov.br/app");
      } else {
        console.error("VLibras não carregou.");
      }
    };

    document.body.appendChild(script);
  }, []);

  return (
    <div className="enabled" data-vw="true">
      <div data-vw-access-button="true"></div>
      <div data-vw-plugin-wrapper="true"></div>
    </div>
  );
}
