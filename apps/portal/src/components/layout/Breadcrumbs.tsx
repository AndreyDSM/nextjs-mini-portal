"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "@/components/breadcrumbs.css";

const labelMap: Record<string, string> = {
  // Público
  transparencia: "Transparência",
  despesas: "Despesas",
  licitacoes: "Licitações",
  contratos: "Contratos",
  servidores: "Servidores & Remuneração",
  esic: "e-SIC",
  ouvidoria: "Ouvidoria",

  // Almoxarifado
  almoxarifado: "Almoxarifado",
  itens: "Itens",
  movimentacoes: "Movimentações",
  requisicoes: "Requisições",

  // Admin
  admin: "Administração",
  dashboard: "Dashboard",
  usuarios: "Usuários",
  modulos: "Módulos",
  configuracoes: "Configurações",
  categorias: "Categorias",
  locais: "Locais",

  detalhes: "Detalhes",
};

const HIDDEN_SEGMENTS = ["admin"];

export default function Breadcrumbs() {
  const pathname = usePathname();

  if (!pathname || pathname === "/") {
    return (
      <nav aria-label="breadcrumb" className="breadcrumb">
        <ol className="breadcrumb-list">
          <li className="breadcrumb-item active">
            <span>Home</span>
          </li>
        </ol>
      </nav>
    );
  }

  const paths = pathname
    .split("/")
    .filter(Boolean)
    .filter((segment) => !HIDDEN_SEGMENTS.includes(segment));

  const breadcrumbs = paths.map((segment, index) => {
    const href = "/" + paths.slice(0, index + 1).join("/");
    const label =
      labelMap[segment] ||
      segment.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

    return { href, label };
  });

  return (
    <nav aria-label="breadcrumb" className="breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link href="/">Home</Link>
        </li>

        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <li
              key={item.href}
              className={`breadcrumb-item ${isLast ? "active" : ""}`}
              aria-current={isLast ? "page" : undefined}
            >
              {isLast ? (
                <span>{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
