"use client";

import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { FileInput } from "@/src/components/ui/Input/FileInput";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import type { GestorForm, GestorFormState } from "@/src/types/organizacional";
import { LoadingButton } from "../../ui/Button/LoadingButton";
import { useState } from "react";

interface GestorFormModalProps {
  open: boolean;
  form: GestorFormState;
  setForm: (form: GestorFormState) => void;
  onSubmit: () => Promise<void>;
  onClose: () => void;
}


export function GestorFormModal({
  open,
  form,
  setForm,
  onSubmit,
  onClose,
}: GestorFormModalProps) {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);


  async function handleSubmit() {
    setLoading(true);
    try {
      if (form.telefone && form.telefone.replace(/\D/g, "").length < 10) {
        showToast("Telefone inválido", "error");
        return;
      }

      if (!form.nome.trim()) {
        showToast("O nome do gestor é obrigatório", "error");
        return;
      }

      if (!form.cargo.trim()) {
        showToast("O cargo do gestor é obrigatório", "error");
        return;
      }

      await onSubmit();
    } catch (err) {
      console.error("Erro", err);

    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} width="720px">
      <h2 className="text-lg font-semibold mb-6">
        {form.id ? "Editar Gestor" : "Novo Gestor"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <Input
          label="Nome"
          placeholder="Nome *"
          value={form.nome}
          onChange={(e) =>
            setForm({ ...form, nome: e.target.value })
          }
        />

        <Input
          label="Cargo"
          placeholder="Cargo *"
          value={form.cargo}
          onChange={(e) =>
            setForm({ ...form, cargo: e.target.value })
          }
        />

        <Input
          label="E-mail"

          placeholder="E-mail"
          value={form.email || ""}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <Input
          label="Telefone"
          placeholder="Telefone"
          mask="(00) 00000-0000"
          value={form.telefone || ""}
          onChange={(e) =>
            setForm({ ...form, telefone: e.target.value })
          }
        />


        {/* 📸 Upload da foto */}
        <div className="md:col-span-2">
          <FileInput
            label="Foto do gestor"
            accept="image/*"
            file={form.fotoFile ?? null}
            onFileChange={(file) =>
              setForm({ ...form, fotoFile: file })
            }
          />

        </div>

      </div>

      <div className="flex justify-end gap-2 mt-6">
        <button className="btn-cancel" onClick={onClose}>
          Cancelar
        </button>

        <LoadingButton
          loading={loading}
          className="btn-primary"
          onClick={handleSubmit}>
          Salvar
        </LoadingButton>
      </div>
    </Modal>
  );
}
