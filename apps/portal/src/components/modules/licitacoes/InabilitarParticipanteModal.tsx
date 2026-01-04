"use client";

import { useState } from "react";
import { Modal } from "@/src/components/ui/Modal";
import { Button } from "@/src/components/ui/Button/Button";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { inabilitarParticipanteAdmin } from "@/src/services/licitacoesAdmin";

export function InabilitarParticipanteModal({
  participante,
  onClose,
  onSaved,
}: {
  participante: any;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { showToast } = useToast();
  const [motivo, setMotivo] = useState("");

  async function confirmar() {
    if (!motivo) {
      showToast("Informe o motivo", "error");
      return;
    }

    const res = await inabilitarParticipanteAdmin(
      participante.id,
      motivo
    );

    if (res.sucesso) {
      showToast("Participante inabilitado", "success");
      onSaved();
      onClose();
    } else {
      showToast(res.erro, "error");
    }
  }

  return (
    <Modal open onClose={onClose}>
      <h2 className="text-lg font-semibold mb-4">
        Inabilitar Participante
      </h2>

      <textarea
        className="input-default w-full"
        rows={4}
        placeholder="Motivo da inabilitação"
        value={motivo}
        onChange={(e) => setMotivo(e.target.value)}
      />

      <div className="mt-6 flex justify-end gap-2">
        <Button className="btn-secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button className="btn-danger" onClick={confirmar}>
          Inabilitar
        </Button>
      </div>
    </Modal>
  );
}
