"use client";

import React from "react";
import "./Table.css";

export type TableColumn<T> = {
  header: string;
  className?: string;
  render: (row: T) => React.ReactNode;
};

type TableProps<T> = {
  columns: TableColumn<T>[];
  data?: T[];
  loading?: boolean;
  emptyMessage?: string;
  rowKey?: (row: T, index: number) => string;
};

export function Table<T>({
  columns,
  data = [], 
  loading = false,
  emptyMessage = "Nenhum registro encontrado",
  rowKey,
}: TableProps<T>) {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="br-table-card">
      <table className="br-table">
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className={col.className}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td className="br-loading" colSpan={columns.length}>
                Carregando...
              </td>
            </tr>
          ) : !hasData ? (
            <tr>
              <td className="br-empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={rowKey ? rowKey(row, index) : String(index)}>
                {columns.map((col, cIdx) => (
                  <td key={cIdx} className={col.className}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
