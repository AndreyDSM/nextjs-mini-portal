"use client";

import { useState } from "react";

interface Props {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ManifestacaoRespostaModal({ id, onClose, onSuccess }: Props) {
  const [resposta, setResposta] = useState("");
  const [anexo, setAnexo] = useState("");

  async function enviar() {
    const resp = await fetch(`/api/ouvidoria/admin/${id}/responder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texto: resposta,
        anexoUrl: anexo || undefined,
      }),
    });
  
    let json: any = null;
    try {
      json = await resp.json();
    } catch {
      console.error("❌ JSON vazio do backend");
    }
  
    if (!resp.ok || !json?.sucesso) {
      console.error("❌ Falha ao responder:", json);
      alert("Erro ao enviar resposta.");
      return;
    }
  
    onSuccess();
    onClose();
  }
  
  return (
    <div className="modal-content">
      <h2>Responder Manifestação</h2>

      <textarea
        rows={6}
        placeholder="Digite a resposta..."
        value={resposta}
        onChange={(e) => setResposta(e.target.value)}
      />

      <input
        type="text"
        placeholder="URL do anexo (opcional)"
        value={anexo}
        onChange={(e) => setAnexo(e.target.value)}
      />

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={onClose}>
          Cancelar
        </button>

        <button className="btn-salvar" onClick={enviar}>
          Enviar
        </button>
      </div>
    </div>
  );
}
