"use client";

import { useState } from "react";
import { useToast } from "@/src/components/ui/toast/ToastProvider";

interface Props {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ProrrogarPrazoModal({ id, onClose, onSuccess }: Props) {
  const [dias, setDias] = useState("10");
  const [justificativa, setJustificativa] = useState("");

  const { showToast } = useToast();

  async function enviar() {
    if (!dias || Number(dias) <= 0) {
      showToast("O número de dias deve ser maior que zero.", "warning");
      return;
    }

    if (!justificativa.trim()) {
      showToast("A justificativa é obrigatória.", "warning");
      return;
    }

    try {
      const resp = await fetch(`/api/ouvidoria/admin/${id}/prorrogar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dias: Number(dias),
          justificativa,
        }),
      });

      const json = await resp.json().catch(() => null);

      if (!resp.ok || !json?.sucesso) {
        showToast("Erro ao prorrogar prazo.", "error");
        console.error("❌ Backend error:", json);
        return;
      }

      showToast("Prazo prorrogado com sucesso!", "success");

      onSuccess();
      onClose();

    } catch (error) {
      showToast("Falha na comunicação com o servidor.", "error");
      console.error("❌ Network error:", error);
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
