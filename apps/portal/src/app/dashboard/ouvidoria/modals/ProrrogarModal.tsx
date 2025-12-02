"use client";

import { useState } from "react";

export function ProrrogarPrazoModal({
  id,
  onClose,
  onSuccess,
}: {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [dias, setDias] = useState(10);
  const [justificativa, setJustificativa] = useState("");

  async function enviar() {
    const resp = await fetch(`/api/ouvidoria/admin/${id}/prorrogar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dias,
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
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2>Prorrogar Prazo</h2>

        <input
          type="number"
          min={1}
          value={dias}
          onChange={(e) => setDias(Number(e.target.value))}
          placeholder="Dias de prorrogação"
        />

        <textarea
          rows={5}
          placeholder="Justificativa..."
          value={justificativa}
          onChange={(e) => setJustificativa(e.target.value)}
        />

        <div className="modal-card-actions">
          <button onClick={onClose}>Cancelar</button>
          <button className="btn-primary" onClick={enviar}>Confirmar</button>
        </div>
      </div>
    </div>
  );
}
