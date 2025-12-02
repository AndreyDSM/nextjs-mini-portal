"use client";

import { useState } from "react";

export function ManifestacaoRespostaModal({
  id,
  onClose,
  onSuccess,
}: {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [texto, setTexto] = useState("");
  const [anexoUrl, setAnexoUrl] = useState("");

  async function enviar() {
    const resp = await fetch(`/api/ouvidoria/admin/${id}/responder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texto,
        anexoUrl: anexoUrl || undefined,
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
        <h2>Responder Manifestação</h2>

        <textarea
          rows={6}
          placeholder="Digite a resposta..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />

        <input
          type="text"
          placeholder="URL do anexo (opcional)"
          value={anexoUrl}
          onChange={(e) => setAnexoUrl(e.target.value)}
        />

        <div className="modal-card-actions">
          <button onClick={onClose}>Cancelar</button>
          <button className="btn-primary" onClick={enviar}>Enviar</button>
        </div>
      </div>
    </div>
  );
}
