"use client";

import { useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";

interface Props {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ManifestacaoRespostaModal({ id, onClose, onSuccess }: Props) {
  const [resposta, setResposta] = useState("");
  const [anexo, setAnexo] = useState("");

  const { showToast } = useToast();

  async function enviar() {
    if (!resposta.trim()) {
      showToast("A resposta não pode estar vazia.", "warning");
      return;
    }

    try {
      const resp = await fetch(`/api/ouvidoria/admin/${id}/responder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          texto: resposta,
          anexoUrl: anexo || undefined,
        }),
      });

      const json = await resp.json().catch(() => null);

      if (!resp.ok || !json?.sucesso) {
        showToast("Erro ao enviar resposta.", "error");
        console.error("❌ Backend retornou erro:", json);
        return;
      }

      showToast("Resposta enviada com sucesso!", "success");

      onSuccess();
      onClose();

    } catch (error) {
      showToast("Falha na comunicação com o servidor.", "error");
      console.error("❌ Erro inesperado:", error);
    }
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
