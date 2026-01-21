"use client";

import { useTenant } from "@/hooks/useTenant";

export default function PublicHome() {
  const { tenant: cliente, loading } = useTenant();

  const todosModulos = [
    { nome: "DESPESAS", label: "Despesas", cor: "#FECACA", icone: "/icons/despesas.svg", link: "/despesas" },
    { nome: "ESIC", label: "e-SIC", cor: "#FEF9C3", icone: "/icons/esic.svg", link: "/esic" },
    { nome: "OUVIDORIA", label: "Ouvidoria", cor: "#FCE7F3", icone: "/icons/ouvidoria.svg", link: "/ouvidoria" },
    { nome: "PORTAL", label: "Portal Institucional", cor: "#E0E7FF", icone: "/icons/portal.svg", link: "/portal" },
    { nome: "TRANSPARENCIA", label: "Transparência", cor: "#D1FAE5", icone: "/icons/transparencia.svg", link: "/transparencia" },
    { nome: "FAQ", label: "FAQ", cor: "#D1FAE5", icone: "/icons/faq.svg", link: "/faq" },
    { nome: "ESTRUTURA_ORGANIZACIONAL", label: "Estrutura Organizacional", cor: "#D1FAE5", icone: "/icons/estrutura.svg", link: "/estrutura_organizacional" },
    { nome: "LICITACOES_CONTRATOS", label: "Licitações e Contratos", cor: "#D1FAE5", icone: "/icons/licitacoes.svg", link: "/licitacoes_contratos" },
    { nome: "SERVIDORES_REMUNERACAO", label: "Servidores & Remuneração", cor: "#D1FAE5", icone: "/icons/servidores.svg", link: "/servidores_remuneracao" },
    { nome: "ALMOXARIFADO", label: "Almoxarifado", cor: "#D1FAE5", icone: "/icons/almoxarifado.svg", link: "/almoxarifado" },


  ];

  if (loading) return <p>Carregando...</p>;
  if (!cliente) return <p>Erro ao carregar informações.</p>;

  const modulosAtivos = todosModulos.filter((m) =>
  cliente.modulos.some((cm: { codigo: string; }) => cm.codigo === m.nome)
);


  return (
    <section className="public-container">
      <h4 className="public-title">Portal da Transparência - {cliente.nome}</h4>
      <p className="public-subtitle">Escolha abaixo um dos módulos disponíveis:</p>

      <div className="grid-modulos">
        {modulosAtivos.map((mod) => (
          <a href={mod.link} key={mod.nome} className="card-modulo">
            <div className="icon-wrapper" style={{ backgroundColor: mod.cor }}>
              <img src={mod.icone} alt={mod.label} width={42} height={42} />
            </div>
            <span className="modulo-label">{mod.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
