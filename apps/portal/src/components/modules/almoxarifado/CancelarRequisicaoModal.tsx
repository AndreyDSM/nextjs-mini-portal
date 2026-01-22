"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal/Modal";
import { Input } from "@/components/ui/Input/input";
import { Button } from "@/components/ui/Button/Button";
import { LoadingButton } from "@ui/Button";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: (motivo: string) => Promise<void>;
};

export default function CancelarRequisicaoModal({
  open,
  onClose,
  onConfirm,
}: Props) {
  const [motivo, setMotivo] = useState("");

  async function handleConfirm() {
    if (motivo.trim().length < 5) return;
    await onConfirm(motivo);
    setMotivo("");
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          Informe o motivo do cancelamento
        </p>

        <Input
          label="Motivo"
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
          placeholder="Descreva o motivo do cancelamento"
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Voltar
          </Button>

          <LoadingButton  onClick={handleConfirm}>
            Confirmar cancelamento
          </LoadingButton>
        </div>
      </div>
    </Modal>
  );
}
