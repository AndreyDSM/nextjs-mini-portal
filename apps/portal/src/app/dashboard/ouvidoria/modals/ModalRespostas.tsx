"use client";

import { useEffect, useState } from "react";
import { Manifestacao } from "../types";

export default function ModalRespostas({
  data,
  onClose,
}: {
  data: Manifestacao;
  onClose: () => void;
}) {
  const [respostas, setRespostas] = useState([]);

  useEffect(() => {
    async function load() {
      const resp = await fetch(`/api/admin/ouvidoria/manifestacoes/${data.id}/respostas`);
      const json = await resp.json();
      setRespostas(json.respostas || []);
    }
    load();
  }, [data.id]);

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Respostas enviadas</h2>

        {respostas.length === 0 && <p>Nenhuma resposta enviada.</p>}

        {respostas.map((r: any) => (
          <div
            key={r.id}
            style={{
              borderBottom: "1px solid #e2e8f0",
              padding: "0.7rem 0",
            }}
          >
            <p><strong>Data:</strong> {new Date(r.data).toLocaleString()}</p>
            <p>{r.texto}</p>
          </div>
        ))}

        <button className="btn-primary" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}
