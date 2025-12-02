"use client";

import { useState, useEffect } from "react";

export function VerRespostasModal({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const [respostas, setRespostas] = useState<any[]>([]);

  async function carregar() {
    const resp = await fetch(`/api/ouvidoria/admin/${id}/respostas`);
    const json = await resp.json();
    if (json.sucesso) setRespostas(json.respostas);
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="modal-backdrop">
      <div className="modal-card" style={{ width: 600 }}>
        <h2>Respostas Enviadas</h2>

        {respostas.length === 0 && <p>Nenhuma resposta enviada ainda.</p>}

        {respostas.map((r) => (
          <div key={r.id} style={{ marginBottom: "1rem" }}>
            <p>
              <strong>{r.autorNome}</strong> —{" "}
              {new Date(r.enviadoEm).toLocaleString("pt-BR")}
            </p>
            <p>{r.texto}</p>

            {r.anexoUrl && (
              <p>
                Anexo:{" "}
                <a
                  href={r.anexoUrl}
                  target="_blank"
                  style={{ color: "#2563eb" }}
                >
                  abrir
                </a>
              </p>
            )}

            <hr style={{ margin: "0.7rem 0" }} />
          </div>
        ))}

        <div className="modal-card-actions">
          <button onClick={onClose}>Fechar</button>
        </div>
      </div>
    </div>
  );
}
