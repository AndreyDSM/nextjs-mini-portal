"use client";

import {
  FiHome,
  FiFileText,
  FiBook,
  FiMic,
  FiList,
  FiMenu,
  FiHelpCircle,
  FiSettings,
  FiUsers,
  FiLayers
} from "react-icons/fi";
import { useTenant } from "@/src/hooks/useTenant";

type SidebarProps = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
};

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const { tenant, loading } = useTenant();

  const todosMenus = [
    { nome: "DESPESAS", icon: <FiFileText />, label: "Despesas", link: "/dashboard/despesas" },
    { nome: "LICITACOES", icon: <FiList />, label: "Licitações", link: "/dashboard/licitacoes" },
    { nome: "ESIC", icon: <FiBook />, label: "e-SIC", link: "/dashboard/esic" },
    { nome: "OUVIDORIA", icon: <FiMic />, label: "Ouvidoria", link: "/dashboard/ouvidoria" },
    { nome: "PORTAL", icon: <FiHome />, label: "Portal", link: "/dashboard/portal" },
    { nome: "FAQ", icon: <FiHelpCircle />, label: "Faq", link: "/dashboard/faq" },
    { nome: "ESTRUTURA_ORGANIZACIONAL", icon: <FiLayers />, label: "Estrutura Organizacional", link: "/dashboard/estrutura_organizacional" },
    { nome: "LICITACOES_CONTRATOS", icon: <FiLayers />, label: "Licitações e Contratos", link: "/dashboard/licitacoes_contratos" },
    { nome: "SERVIDORES_REMUNERACAO", icon: <FiUsers />, label: "Servidores & Remuneração", link: "/dashboard/servidores_remuneracao" }



  ];

  if (loading) {
    return (
      <aside className="sidebar">
        <div className="sidebar-header">Carregando menu...</div>
      </aside>
    );
  }

  const modulosAtivos = todosMenus.filter(item =>
    tenant?.modulos?.includes(item.nome)
  );

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <span className="sidebar-logo">Logo</span>}
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          <FiMenu size={22} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <a href="/dashboard" className="sidebar-item">
          <FiHome />
          {!collapsed && <span>Painel</span>}
        </a>

        {modulosAtivos.map((item, i) => (
          <a key={i} href={item.link} className="sidebar-item">
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-separator"></div>

      <nav className="sidebar-nav">
        <a href="/dashboard/configuracoes" className="sidebar-item">
          <FiSettings />
          {!collapsed && <span>Configurações</span>}
        </a>
      </nav>
    </aside>
  );
}
