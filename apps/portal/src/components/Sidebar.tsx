"use client";

import { FiHome, FiDollarSign, FiFileText, FiBook, FiMic, FiList, FiMenu } from "react-icons/fi";

export default function Sidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const menu = [
    { icon: <FiHome />, label: "Painel", link: "/dashboard" },
    { icon: <FiDollarSign />, label: "Receitas", link: "/receitas" },
    { icon: <FiFileText />, label: "Despesas", link: "/despesas" },
    { icon: <FiList />, label: "Licitações", link: "/licitacoes" },
    { icon: <FiBook />, label: "e-SIC", link: "/esic" },
    { icon: <FiMic />, label: "Ouvidoria", link: "/ouvidoria" },
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <span className="sidebar-logo">Logo</span>}
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          <FiMenu size={22} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {menu.map((item, i) => (
          <a key={i} href={item.link} className="sidebar-item">
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-separator"></div>

      <div className="sidebar-footer">
        <div className="sidebar-user">N</div>
      </div>
    </aside>
  );
}
