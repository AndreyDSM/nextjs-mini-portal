"use client";

import "./pagination.css";

interface PaginationProps {
  pagina: number;
  totalPaginas: number;
  limite: number;
  onPageChange: (value: number) => void;
  onLimitChange: (value: number) => void;
}

export function Pagination({
  pagina,
  totalPaginas,
  limite,
  onPageChange,
  onLimitChange,
}: PaginationProps) {
  return (
    <div className="pagination-wrapper">
      <button
        disabled={pagina <= 1}
        onClick={() => onPageChange(pagina - 1)}
      >
        ◀ Anterior
      </button>

      <span>
        Página <b>{pagina}</b> de <b>{totalPaginas}</b>
      </span>

      <button
        disabled={pagina >= totalPaginas}
        onClick={() => onPageChange(pagina + 1)}
      >
        Próxima ▶
      </button>

      <select
        value={limite}
        onChange={(e) => onLimitChange(Number(e.target.value))}
      >
        <option value={10}>10 / pág</option>
        <option value={20}>20 / pág</option>
        <option value={50}>50 / pág</option>
      </select>
    </div>
  );
}
