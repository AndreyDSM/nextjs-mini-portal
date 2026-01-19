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
  FiLayers,
  FiBox,
} from "react-icons/fi";

import { useTenant } from "@/hooks/useTenant";
import { useAuth } from "@/hooks/useAuth";

type SidebarProps = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
};

const MENU_CONFIG = [
  { codigo: "DESPESAS", icon: <FiFileText />, label: "Despesas", link: "/dashboard/despesas" },
  { codigo: "ESIC", icon: <FiBook />, label: "e-SIC", link: "/dashboard/esic" },
  { codigo: "OUVIDORIA", icon: <FiMic />, label: "Ouvidoria", link: "/dashboard/ouvidoria" },
  { codigo: "PORTAL", icon: <FiHome />, label: "Portal", link: "/dashboard/portal" },
  { codigo: "ESTRUTURA_ORGANIZACIONAL", icon: <FiLayers />, label: "Estrutura Organizacional", link: "/dashboard/estrutura_organizacional" },
  { codigo: "LICITACOES_CONTRATOS", icon: <FiList />, label: "Licitações e Contratos", link: "/dashboard/licitacoes_contratos" },
  { codigo: "SERVIDORES_REMUNERACAO", icon: <FiUsers />, label: "Servidores & Remuneração", link: "/dashboard/servidores_remuneracao" },
  { codigo: "ALMOXARIFADO", icon: <FiBox />, label: "Almoxarifado", link: "/dashboard/almoxarifado" },
];

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const { tenant, loading: tenantLoading } = useTenant();
  const { usuario, loading: authLoading } = useAuth();

  if (tenantLoading || authLoading) {
    return (
      <aside className="sidebar">
        <div className="sidebar-header">Carregando menu...</div>
      </aside>
    );
  }

  const modulosPermitidos = usuario?.modulos?.map(
    (m: { modulo: string }) => m.modulo
  );

  const menusVisiveis = MENU_CONFIG.filter(menu =>
    modulosPermitidos?.includes(menu.codigo)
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

        {menusVisiveis.map((item) => (
          <a key={item.codigo} href={item.link} className="sidebar-item">
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-separator" />

      <nav className="sidebar-nav">
        <a href="/dashboard/configuracoes" className="sidebar-item">
          <FiSettings />
          {!collapsed && <span>Configurações</span>}
        </a>
      </nav>
    </aside>
  );
}
