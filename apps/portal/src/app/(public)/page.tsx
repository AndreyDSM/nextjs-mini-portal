"use client";

import { useEffect, useState } from "react";

type ClienteInfo = {
  nome: string;
  logoUrl: string | null;
  modulos: string[];
};

export default function PublicHome() {
  const [cliente, setCliente] = useState<ClienteInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const todosModulos = [
    { nome: "DESPESAS", label: "Despesas", cor: "#FECACA", icone: "/icons/despesas.svg", link: "/despesas" },
    { nome: "ESIC", label: "e-SIC", cor: "#FEF9C3", icone: "/icons/esic.svg", link: "/esic" },
    { nome: "LICITACOES", label: "Licitações", cor: "#DBEAFE", icone: "/icons/licitacoes.svg", link: "/licitacoes" },
    { nome: "OUVIDORIA", label: "Ouvidoria", cor: "#FCE7F3", icone: "/icons/ouvidoria.svg", link: "/ouvidoria" },
    { nome: "PORTAL", label: "Portal Institucional", cor: "#E0E7FF", icone: "/icons/portal.svg", link: "/portal" },
    { nome: "TRANSPARENCIA", label: "Transparência", cor: "#D1FAE5", icone: "/icons/transparencia.svg", link: "/transparencia" },
  ];

  useEffect(() => {
    async function load() {
      try {
        const resp = await fetch("/api/tenant/me");
        const data = await resp.json();

        if (data.sucesso) setCliente(data.cliente);
      } catch (e) {
        console.error("Erro ao carregar cliente:", e);
      }
      setLoading(false);
    }

    load();
  }, []);

  if (loading) return <p>Carregando...</p>;
  if (!cliente) return <p>Erro ao carregar informações.</p>;

  const modulosAtivos = todosModulos.filter((m) =>
    cliente.modulos.includes(m.nome)
  );

  return (
    <section className="public-container">
      <h1 className="public-title">Bem-vindo ao portal de {cliente.nome}</h1>
      <p className="public-subtitle">Escolha abaixo um dos módulos disponíveis:</p>

      <div className="grid-modulos">
        {modulosAtivos.map((mod) => (
          <a href={mod.link} key={mod.nome} className="card-modulo">
            <div className="icon-wrapper" style={{ backgroundColor: mod.cor }}>
              <img src={mod.icone} alt={mod.label} width={42} height={42} />
            </div>
            <span>{mod.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
