"use client";

import { useRef, useState } from "react";
import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { Button } from "@/src/components/ui/Button/Button";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { importarRemuneracoesCsvAdmin } from "@/src/services/servidoresRemuneracao";
import { FileInput } from "@/src/components/ui/Input/FileInput";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
}

export default function ImportarRemuneracoesCsvModal({
  open,
  onClose,
  onSaved,
}: Props) {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [ano, setAno] = useState("");
  const [mes, setMes] = useState("");

  // 🔑 arquivo em REF (não perde valor)
  const fileRef = useRef<File | null>(null);

  function resetForm() {
    setAno("");
    setMes("");
    fileRef.current = null;
  }

  async function handleImportar() {
    if (ano.length !== 4) {
      showToast("Informe um ano válido (4 dígitos)", "error");
      return;
    }

    const mesNum = Number(mes);
    if (!mes || mesNum < 1 || mesNum > 12) {
      showToast("Informe um mês válido (01 a 12)", "error");
      return;
    }

    if (!fileRef.current) {
      showToast("Selecione o arquivo CSV", "error");
      return;
    }

    const formData = new FormData();
    formData.append("ano", ano);
    formData.append("mes", mes);
    formData.append("file", fileRef.current);

    setLoading(true);
    try {
      await importarRemuneracoesCsvAdmin(formData);

      showToast("Importação CSV realizada com sucesso", "success");
      resetForm();
      onClose();
      await onSaved();
    } catch (err) {
      console.error(err);
      showToast("Erro ao importar CSV", "error");
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  return (
    <Modal open={open} onClose={handleClose} width="520px">
      <h2 className="text-lg font-semibold mb-4">
        Importar remunerações via CSV
      </h2>

      {/* COMPETÊNCIA */}
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Ano"
          maxLength={4}
          inputMode="numeric"
          value={ano}
          onChange={(e) =>
            setAno(e.target.value.replace(/\D/g, "").slice(0, 4))
          }
        />

        <Input
          label="Mês"
          maxLength={2}
          inputMode="numeric"
          value={mes}
          onChange={(e) =>
            setMes(e.target.value.replace(/\D/g, "").slice(0, 2))
          }
        />
      </div>

      {/* ARQUIVO CSV */}
      <div className="mt-4">
      <FileInput
  label="Arquivo CSV"
  accept=".csv"
  file={fileRef.current}
  onFileChange={(file) => {
    fileRef.current = file;
  }}
/>

      </div>

      <p className="text-xs text-slate-500 mt-3">
        O arquivo CSV deve seguir o layout oficial de importação.
      </p>

      {/* AÇÕES */}
      <div className="flex justify-end gap-2 mt-6">
        <Button onClick={handleClose}>Cancelar</Button>

        <LoadingButton
          loading={loading}
          className="btn-primary"
          onClick={handleImportar}
        >
          Importar CSV
        </LoadingButton>
      </div>
    </Modal>
  );
}
