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
    tipoMaterial: string;
    categoriaId: string;

  }) => Promise<void>;
};

function ErroItens(codigo?: string) {
  switch (codigo) {
    case "NOME_DE_ITEM_JA_EXISTENTE":
      return "Já existe um item cadastrado com esse nome.";

    case "CODIGO_DE_ITEM_JA_EXISTENTE":
      return "Já existe um item cadastrado com esse código.";

    case "SEM_PERMISSAO":
      return "Você não tem permissão para executar esta ação.";

    default:
      return "Erro ao salvar item.";
  }
}


export default function ItemModal({
  open,
  item,
  categorias,
  onClose,
  onSubmit,
}: Props) {
  const { showToast } = useToast();

  const [form, setForm] = useState<{
    nome: string;
    codigo: string;
    descricao: string;
    unidadeMedida: string;
    estoqueMinimo: string;
    tipoMaterial: string;
    categoriaId: string;
  }>({
    nome: "",
    codigo: "",
    descricao: "",
    unidadeMedida: "",
    estoqueMinimo: "",
    tipoMaterial: "",
    categoriaId: "",

  });

  const [loading, setLoading] = useState(false);

  /* ============================
   * LOAD E RESET
   * ============================ */
  useEffect(() => {
    if (item) {
      setForm({
        nome: item.nome ?? "",
        codigo: item.codigo ?? "",
        descricao: item.descricao ?? "",
        unidadeMedida: item.unidadeMedida ?? "",
        estoqueMinimo:
          item.estoqueMinimo !== undefined
            ? String(item.estoqueMinimo)
            : "",
        tipoMaterial: item.tipoMaterial ?? "",
        categoriaId: item.categoriaId ?? "",
      });
    } else {
      setForm({
        nome: "",
        codigo: "",
        descricao: "",
        unidadeMedida: "",
        estoqueMinimo: "",
        tipoMaterial: "",
        categoriaId: "",
      });
    }
  }, [item, open]);

  /* ============================
   * SUBMIT
   * ============================ */
  async function handleSubmit() {
    if (
      !form.nome ||
      !form.codigo ||
      !form.unidadeMedida ||
      !form.tipoMaterial ||
      !form.categoriaId
    ) {
      showToast("Preencha todos os campos obrigatórios", "warning");
      return;
    }

    if (form.estoqueMinimo === "") {
      showToast(
        "Informe o estoque mínimo (use 0 se não houver mínimo)",
        "warning"
      );
      return;
    }

    const estoqueMinimo = Number(form.estoqueMinimo);

    if (!Number.isInteger(estoqueMinimo) || estoqueMinimo < 0) {
      showToast(
        "Estoque mínimo deve ser um número inteiro maior ou igual a zero",
        "warning"
      );
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        nome: form.nome.trim(),
        codigo: form.codigo.trim(),
        descricao: form.descricao?.trim() || undefined,
        unidadeMedida: form.unidadeMedida,
        tipoMaterial: form.tipoMaterial,
        categoriaId: form.categoriaId,
        estoqueMinimo,
      });

      showToast(
        item ? "Item atualizado com sucesso" : "Item cadastrado com sucesso",
        "success"
      );

      onClose();
    } catch (err: any) {
      showToast(
        ErroItens(err.message),
        "error"
      );
    } finally {
      setLoading(false);
    }

  }

  /* ============================
   * RENDER
   * ============================ */
  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <Input
          label="Nome"
          value={form.nome}
          onChange={(e) =>
            setForm({ ...form, nome: e.target.value })
          }
          required
        />

        <Input
          label="Código"
          value={form.codigo}
          onChange={(e) =>
            setForm({ ...form, codigo: e.target.value })
          }
          required
        />

        <Input
          label="Descrição"
          value={form.descricao}
          onChange={(e) =>
            setForm({ ...form, descricao: e.target.value })
          }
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
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={form.estoqueMinimo}
          onKeyDown={(e) => {
            if (["e", "E", "+", "-", ".", ","].includes(e.key)) {
              e.preventDefault();
            }
          }}
          onChange={(e) => {
            const raw = e.target.value;

            if (raw === "") {
              setForm({ ...form, estoqueMinimo: "" });
              return;
            }

            if (!/^\d+$/.test(raw)) return;

            setForm({
              ...form,
              estoqueMinimo: raw,
            });
          }}
        />

        <Select
          label="Tipo de material"
          value={form.tipoMaterial}
          onChange={(e) =>
            setForm({ ...form, tipoMaterial: e.target.value })
          }
          options={[
            { value: "CONSUMO", label: "Material de consumo" },
            { value: "PERMANENTE", label: "Material permanente" },
          ]}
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
