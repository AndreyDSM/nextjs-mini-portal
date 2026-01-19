"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/input";
import { useEffect, useState } from "react";
import { LoadingButton } from "@ui/Button";
import { useToast } from "@ui/toast";
import { CategoriaDTO } from "@/types/almoxarifado";

type Props = {
  open: boolean;
  categoria?: CategoriaDTO | null;
  onClose: () => void;
  onSubmit: (data: {
    nome: string;
    descricao?: string;
  }) => Promise<void>;
};

export default function CategoriaModal({
  open,
  categoria,
  onClose,
  onSubmit,
}: Props) {
  const { showToast } = useToast();

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (categoria) {
      setNome(categoria.nome);
      setDescricao(categoria.descricao || "");
    } else {
      setNome("");
      setDescricao("");
    }
  }, [categoria, open]);

  async function handleSubmit() {
    if (!nome.trim()) {
      showToast("Informe o nome da categoria", "error");
      return;
    }

    try {
      setLoading(true);
      await onSubmit({ nome, descricao });
    } catch {
      showToast("Erro ao salvar categoria", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-lg font-semibold mb-6">Nova Categoria</h2>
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
            {categoria ? "Atualizar" : "Salvar"}
          </LoadingButton>
        </div>
      </div>
    </Modal>
  );
}
