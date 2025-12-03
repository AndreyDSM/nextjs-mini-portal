"use client";

import { useState } from "react";

interface Props {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ProrrogarPrazoModal({ id, onClose, onSuccess }: Props) {
  const [dias, setDias] = useState("10");
  const [justificativa, setJustificativa] = useState("");

  async function enviar() {
    const resp = await fetch(`/api/ouvidoria/admin/${id}/prorrogar`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dias: Number(dias),
        justificativa,
      }),
    });

    const json = await resp.json();

    if (json.sucesso) {
      onSuccess();
      onClose();
    }
  }

  return (
    <div className="modal-content">
      <h2>Prorrogar Prazo</h2>

      <input
        type="number"
        min={1}
        value={dias}
        onChange={(e) => setDias(e.target.value)}
      />

      <textarea
        rows={5}
        placeholder="Justificativa..."
        value={justificativa}
        onChange={(e) => setJustificativa(e.target.value)}
      />

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={onClose}>
          Cancelar
        </button>

        <button className="btn-salvar" onClick={enviar}>
          Confirmar
        </button>
      </div>
    </div>
  );
}
