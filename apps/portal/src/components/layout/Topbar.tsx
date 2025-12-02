"use client";

export default function Topbar({ clienteId }: { clienteId: string | null }) {
  return (
    <div className="topbar">
      <div className="topbar-logo">
        <img src="/icons/governo.svg" width={22} height={22} />
        <span>Portal da Transparência</span>
      </div>

      <div className="topbar-menu">
        <a href="/">Início</a>
        <a href="/ouvidoria">Ouvidoria</a>
        <a href="/esic">e-SIC</a>
      </div>
    </div>
  );
}
