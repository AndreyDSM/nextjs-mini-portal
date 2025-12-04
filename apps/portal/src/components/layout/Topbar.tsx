"use client";

import AccessibilityBar from "./AccessibilityBar";

export default function Topbar({ clienteId }: { clienteId: string | null }) {
  return (
    <div className="topbar">
      <div className="topbar-left">

        {/* LINKS DE ACESSIBILIDADE */}
        <nav className="topbar-accessibility-nav">
        <a href="/" className="topbar-skip-link">
            Home
          </a>
          <span className="separator"> | </span>
          <a href="#conteudo-principal" className="topbar-skip-link">
            Ir para o conteúdo principal
          </a>
          <span className="separator"> | </span>
          <a href="#rodape" className="topbar-skip-link">
            Ir para o rodapé
          </a>
        </nav>

      </div>

      <div className="topbar-right">
        <nav className="topbar-menu">
          <a href="/acessibilidade">Acessibilidade</a>
        </nav>

        <AccessibilityBar />
      </div>
    </div>
  );
}
