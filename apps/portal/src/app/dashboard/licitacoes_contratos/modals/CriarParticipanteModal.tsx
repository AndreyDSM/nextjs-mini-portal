"use client";

import { useState } from "react";
import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { Button } from "@/src/components/ui/Button/Button";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { createParticipanteAdmin } from "@/src/services/licitacoesAdmin";

export function CriarParticipanteModal({
  processoId,
  onClose,
  onSaved,
}: {
  processoId: string;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    razaoSocial: "",
    cnpj: "",
    representante: "",
    email: "",
  });

  async function salvar() {
    if (!form.razaoSocial || !form.cnpj || !form.representante) {
      showToast("Preencha os campos obrigatórios", "error");
      return;
    }

    const res = await createParticipanteAdmin(processoId, form);
    if (res.sucesso) {
      showToast("Participante cadastrado", "success");
      onSaved();
      onClose();
    } else {
      showToast(res.erro, "error");
    }
  }

  return (
    <Modal open onClose={onClose}>
      <h2 className="text-lg font-semibold mb-4">
        Novo Participante
      </h2>

      <div className="space-y-3">
        <Input
          label="Razão Social"
          value={form.razaoSocial}
          onChange={(e) =>
            setForm({ ...form, razaoSocial: e.target.value })
          }
        />

        <Input
          label="CNPJ"
          value={form.cnpj}
          onChange={(e) =>
            setForm({ ...form, cnpj: e.target.value })
          }
        />

        <Input
          label="Representante"
          value={form.representante}
          onChange={(e) =>
            setForm({ ...form, representante: e.target.value })
          }
        />

        <Input
          label="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button className="btn-secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button className="btn-primary" onClick={salvar}>
          Salvar
        </Button>
      </div>
    </Modal>
  );
}
