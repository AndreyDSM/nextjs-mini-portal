"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "@/src/components/breadcrumbs.css";

const labelMap: Record<string, string> = {
  despesas: "Despesas",
  licitacoes: "Licitações",
  transparencia: "Transparência",
  esic: "e-SIC",
  ouvidoria: "Ouvidoria",
  servidores: "Servidores & Remuneração",
  contratos: "Contratos",
  detalhes: "Detalhes",
};

export default function Breadcrumbs() {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <nav aria-label="breadcrumb" className="breadcrumb">
        <ol className="breadcrumb-list">
          <li className="breadcrumb-item">
            <span>Home</span>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
         
          </li>
        </ol>
      </nav>
    );
  }

  const paths = pathname.split("/").filter(Boolean);

  const breadcrumbs = paths.map((segment, index) => {
    const href = "/" + paths.slice(0, index + 1).join("/");
    const label = labelMap[segment] || segment.replace("-", " ");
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
              key={index}
              className={`breadcrumb-item ${isLast ? "active" : ""}`}
              aria-current={isLast ? "page" : undefined}
            >
              {isLast ? <span>{item.label}</span> : <Link href={item.href}>{item.label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
