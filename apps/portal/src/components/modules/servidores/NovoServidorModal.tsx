"use client";

import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { useState } from "react";

interface ServidorFormState {
  nome: string;
  cpf?: string;
  matricula?: string;
}

interface Props {
  open: boolean;
  form: ServidorFormState;
  setForm: (form: ServidorFormState) => void;
  onSubmit: () => Promise<void>;
  onClose: () => void;
}

export default function NovoServidorModal({
  open,
  form,
  setForm,
  onSubmit,
  onClose,
}: Props) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    try {
      setLoading(true);

      if (!form.nome.trim()) {
        showToast("O nome do servidor é obrigatório", "error");
        return;
      }

      if (form.cpf) {
        const cpfLimpo = form.cpf.replace(/\D/g, "");
        if (cpfLimpo.length !== 11) {
          showToast("CPF inválido", "error");
          return;
        }
      }

      await onSubmit();
    } catch (err) {
      console.error(err);
      showToast("Erro ao salvar servidor", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} width="720px">
      <h2 className="text-lg font-semibold mb-6">
        Novo Servidor
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Nome completo"
          placeholder="Nome completo *"
          value={form.nome}
          onChange={(e) =>
            setForm({ ...form, nome: e.target.value })
          }
        />

        <Input
          label="CPF"
          placeholder="CPF"
          mask="000.000.000-00"
          value={form.cpf || ""}
          onChange={(e) =>
            setForm({ ...form, cpf: e.target.value })
          }
        />

        <Input
          label="Matrícula"
          placeholder="Matrícula"
          value={form.matricula || ""}
          onChange={(e) =>
            setForm({ ...form, matricula: e.target.value })
          }
        />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <button className="btn-cancel" onClick={onClose}>
          Cancelar
        </button>

        <LoadingButton
          loading={loading}
          className="btn-primary"
          onClick={handleSubmit}
        >
          Salvar
        </LoadingButton>
      </div>
    </Modal>
  );
}
