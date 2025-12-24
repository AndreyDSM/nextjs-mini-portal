"use client";

import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { Button } from "@/src/components/ui/Button/Button";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { useState } from "react";
import { importarRemuneracoesAdmin } from "@/src/services/servidoresRemuneracao";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
}

export default function ImportarRemuneracoesModal({
  open,
  onClose,
  onSaved,
}: Props) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const [ano, setAno] = useState("");
  const [mes, setMes] = useState("");

  async function handleImportar() {
    if (!ano || !mes) {
      showToast("Informe mês e ano", "error");
      return;
    }

    setLoading(true);
    try {
      await importarRemuneracoesAdmin({
        ano: Number(ano),
        mes: Number(mes),
        registros: [], // versão 1: backend pode gerar com base nos vínculos
      });

      showToast("Importação realizada com sucesso", "success");
      onClose();
      await onSaved();
    } catch {
      showToast("Erro ao importar remunerações", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} width="500px">
      <h2 className="text-lg font-semibold mb-4">
          Gerar remunerações do mês
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Ano"
          maxLength={4}
          value={ano}
          onChange={(e) => setAno(e.target.value.replace(/\D/g, ""))}
        />

        <Input
          label="Mês"
          maxLength={2}
          value={mes}
          onChange={(e) => setMes(e.target.value.replace(/\D/g, ""))}
        />
      </div>

      <p className="text-xs text-slate-500 mt-2">
      Esta ação irá gerar registros de remuneração para todos os vínculos ativos
      no mês e ano informados. Os valores poderão ser ajustados antes da publicação.
      </p>

      <div className="flex justify-end gap-2 mt-6">
        <Button onClick={onClose}>Cancelar</Button>
        <LoadingButton
          loading={loading}
          className="btn-primary"
          onClick={handleImportar}
        >
          Importar
        </LoadingButton>
      </div>
    </Modal>
  );
}
