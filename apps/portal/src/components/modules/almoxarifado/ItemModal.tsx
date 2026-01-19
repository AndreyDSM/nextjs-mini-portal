"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/input";
import { Select } from "@/components/ui/Input/select";
import { useEffect, useState } from "react";
import { LoadingButton } from "@ui/Button";
import { useToast } from "@ui/toast";

type Props = {
  open: boolean;
  item?: any | null;
  categorias: { id: string; nome: string }[];
  onClose: () => void;
  onSubmit: (data: {
    nome: string;
    codigo: string;
    descricao?: string;
    unidadeMedida: string;
    estoqueMinimo: number;
    categoriaId: string;
  }) => Promise<void>;
};

export default function ItemModal({
  open,
  item,
  categorias,
  onClose,
  onSubmit,
}: Props) {
  const { showToast } = useToast();

  const [form, setForm] = useState({
    nome: "",
    codigo: "",
    descricao: "",
    unidadeMedida: "",
    estoqueMinimo: 0,
    categoriaId: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setForm({
        nome: item.nome ?? "",
        codigo: item.codigo ?? "",
        descricao: item.descricao ?? "",
        unidadeMedida: item.unidadeMedida ?? "",
        estoqueMinimo: item.estoqueMinimo ?? 0,
        categoriaId: item.categoriaId ?? "",
      });
    } else {
      setForm({
        nome: "",
        codigo: "",
        descricao: "",
        unidadeMedida: "",
        estoqueMinimo: 0,
        categoriaId: "",
      });
    }
  }, [item, open]);

  async function handleSubmit() {
    if (
      !form.nome ||
      !form.codigo ||
      !form.unidadeMedida ||
      !form.categoriaId
    ) {
      showToast("Preencha todos os campos obrigatórios", "warning");
      return;
    }

    if (form.estoqueMinimo < 0) {
      showToast("Estoque mínimo não pode ser negativo", "warning");
      return;
    }

    try {
      setLoading(true);
      await onSubmit({
        ...form,
        estoqueMinimo: Number(form.estoqueMinimo),
      });
    } catch {
      showToast("Erro ao salvar item", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <Input
          label="Nome"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          required
        />

        <Input
          label="Código"
          value={form.codigo}
          onChange={(e) => setForm({ ...form, codigo: e.target.value })}
          required
        />

        <Input
          label="Descrição"
          value={form.descricao}
          onChange={(e) => setForm({ ...form, descricao: e.target.value })}
        />

        <Select
          label="Unidade de Medida"
          value={form.unidadeMedida}
          onChange={(e) =>
            setForm({ ...form, unidadeMedida: e.target.value })
          }
          options={[
            { value: "UN", label: "Unidade (UN)" },
            { value: "KG", label: "Quilograma (KG)" },
            { value: "L", label: "Litro (L)" },
            { value: "CX", label: "Caixa (CX)" },
            { value: "PCT", label: "Pacote (PCT)" },
            { value: "M", label: "Metro (M)" },
          ]}
        />


        <Input
          label="Estoque mínimo"
          type="number"
          min={0}
          value={form.estoqueMinimo}
          onChange={(e) =>
            setForm({
              ...form,
              estoqueMinimo: Number(e.target.value),
            })
          }
        />

        <Select
          label="Categoria"
          value={form.categoriaId}
          onChange={(e) =>
            setForm({ ...form, categoriaId: e.target.value })
          }
          options={categorias.map((c) => ({
            value: c.id,
            label: c.nome,
          }))}
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <LoadingButton loading={loading} onClick={handleSubmit}>
            {item ? "Atualizar" : "Salvar"}
          </LoadingButton>
        </div>
      </div>
    </Modal>
  );
}
