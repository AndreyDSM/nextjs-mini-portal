"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Input } from "@/components/ui/Input/input";
import { Button } from "@/components/ui/Button/Button";
import { useEffect, useState } from "react";
import { LoadingButton } from "@ui/Button";
import { useToast } from "@ui/toast";

type Props = {
  open: boolean;
  local?: { nome: string; descricao?: string } | null;
  onClose: () => void;
  onSubmit: (data: {
    nome: string;
    descricao?: string;
  }) => Promise<void>;  
  };

export default function LocalModal({
  open,
  local,
  onClose,
  onSubmit,
}: Props) {
  const { showToast } = useToast();

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (local) {
      setNome(local.nome);
      setDescricao(local.descricao || "");
    } else {
      setNome("");
      setDescricao("");
    }
  }, [local, open]);

  async function handleSubmit() {
    if (!nome.trim()) {
      showToast("Informe o nome do local", "warning");
      return;
    }
  
    try {
      setLoading(true);
  
      await onSubmit({
        nome: nome.trim(),
        descricao: descricao?.trim() || undefined,
      });
  
      showToast(
        local
          ? "Local atualizado com sucesso"
          : "Local criado com sucesso",
        "success"
      );
  
      onClose();
    } catch (err: any) {
      switch (err.message) {
        case "LOCAL_JA_EXISTENTE":
          showToast("Já existe um local com esse nome", "error");
          break;
  
        case "LOCAL_NAO_ENCONTRADO":
          showToast(
            "Este local não existe mais ou foi removido",
            "error"
          );
          onClose();
          break;
  
        default:
          showToast("Erro ao salvar local", "error");
      }
    } finally {
      setLoading(false);
    }
  }
  
  

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <Input
          label="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <Input
          label="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <LoadingButton loading={loading} onClick={handleSubmit}>
            {local ? "Atualizar" : "Salvar"}
          </LoadingButton>
        </div>
      </div>
    </Modal>
  );
}
