"use client";

import { useEffect, useState } from "react";

interface Props {
  id: string;
  onClose: () => void;
}

export function VerRespostasModal({ id, onClose }: Props) {
  const [respostas, setRespostas] = useState<
    { id: string; resposta: string; criadoEm: string; anexo?: string }[]
  >([]);

  async function carregar() {
    const resp = await fetch(`/api/ouvidoria/admin/${id}/respostas`);
    const json = await resp.json();

    if (json.sucesso) {
      setRespostas(json.respostas);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="modal-content">
      <h2>Respostas Enviadas</h2>

      {respostas.length === 0 && (
        <p style={{ marginTop: "10px", color: "#475569" }}>
          Nenhuma resposta enviada ainda.
        </p>
      )}

      {respostas.map((r) => (
        <div
          key={r.id}
          style={{
            background: "#f8fafc",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "10px",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              fontSize: "0.85rem",
              color: "#64748b",
              marginBottom: "6px",
            }}
          >
            {new Date(r.criadoEm).toLocaleString("pt-BR")}
          </div>

          <div style={{ whiteSpace: "pre-line" }}>{r.resposta}</div>

          {r.anexo && (
            <a
              href={r.anexo}
              target="_blank"
              style={{
                display: "block",
                marginTop: "8px",
                fontSize: "0.85rem",
                color: "#2563eb",
              }}
            >
              📎 Ver anexo
            </a>
          )}
        </div>
      ))}

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}
