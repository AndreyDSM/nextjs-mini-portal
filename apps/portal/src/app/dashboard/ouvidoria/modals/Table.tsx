"use client";

import { Manifestacao, TipoModal } from "../types";

export default function Table({
  data,
  loading,
  onAction,
}: {
  data: Manifestacao[];
  loading: boolean;
  onAction: (modal: TipoModal, item: Manifestacao) => void;
}) {
  if (loading) return <p>Carregando...</p>;
  if (!data.length) return <p>Nenhuma manifestação encontrada.</p>;

  return (
    <table className="mod-table">
      <thead>
        <tr>
          <th>Protocolo</th>
          <th>Título</th>
          <th>Status</th>
          <th>Data</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        {data.map(item => (
          <tr key={item.id}>
            <td>{item.protocolo}</td>
            <td>{item.titulo}</td>
            <td>
              <span className={`badge badge-${item.status.toLowerCase()}`}>
                {item.status.replace("_", " ")}
              </span>
            </td>
            <td>{new Date(item.dataCriacao).toLocaleDateString()}</td>
            <td className="actions">
              <button onClick={() => onAction("detalhes", item)}>Ver</button>
              <button onClick={() => onAction("prorrogar", item)}>Prorrogar</button>
              <button onClick={() => onAction("responder", item)}>Responder</button>
              <button onClick={() => onAction("respostas", item)}>Respostas</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
