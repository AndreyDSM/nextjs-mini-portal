"use client";

import { useState } from "react";

export default function Filters({
  onFilter,
}: {
  onFilter: (filters: any) => void;
}) {
  const [status, setStatus] = useState("");
  const [protocolo, setProtocolo] = useState("");

  function submit() {
    onFilter({
      status,
      protocolo,
    });
  }

  return (
    <div className="filters-container">
      <div className="filter-item">
        <label>Status</label>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">Todos</option>
          <option value="ABERTA">Aberta</option>
          <option value="EM_ANALISE">Em análise</option>
          <option value="RESPONDIDA">Respondida</option>
          <option value="ARQUIVADA">Arquivada</option>
        </select>
      </div>

      <div className="filter-item">
        <label>Protocolo</label>
        <input
          type="text"
          placeholder="Ex: 202500123"
          value={protocolo}
          onChange={e => setProtocolo(e.target.value)}
        />
      </div>

      <button className="btn-primary" onClick={submit}>
        Filtrar
      </button>
    </div>
  );
}
