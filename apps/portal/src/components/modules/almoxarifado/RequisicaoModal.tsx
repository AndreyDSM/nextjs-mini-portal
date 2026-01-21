"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Button } from "@/components/ui/Button/Button";
import { Select } from "@/components/ui/Input/select";
import { Input } from "@/components/ui/Input/input";
import { useState } from "react";
import { useToast } from "@ui/toast";
import { LoadingButton } from "@ui/Button";

/* ============================
 * TIPOS
 * ============================ */

type ItemOption = {
  id: string;
  nome: string;
};

type ItemReq = {
  itemId: string;
  quantidade: number;
};

export type RequisicaoSubmitPayload = {
  solicitanteNome: string;
  observacao?: string;
  itens: ItemReq[];
};

type Props = {
  open: boolean;
  itens: ItemOption[];
  onClose: () => void;
  onSubmit: (data: RequisicaoSubmitPayload) => Promise<void>;
};

/* ============================
 * COMPONENTE
 * ============================ */

export default function RequisicaoModal({
  open,
  itens,
  onClose,
  onSubmit,
}: Props) {
  const { showToast } = useToast();

  const [solicitanteNome, setSolicitanteNome] = useState("");
  const [observacao, setObservacao] = useState("");
  const [itensReq, setItensReq] = useState<ItemReq[]>([]);
  const [loading, setLoading] = useState(false);

  function addItem() {
    setItensReq((prev) => [...prev, { itemId: "", quantidade: 1 }]);
  }

  function updateItem(
    index: number,
    field: keyof ItemReq,
    value: string | number
  ) {
    setItensReq((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  }

  async function handleSubmit() {
    if (itensReq.length === 0) {
      showToast("Adicione pelo menos um item", "warning");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        solicitanteNome,
        observacao,
        itens: itensReq,
      });

      showToast("Requisição enviada com sucesso", "success");

      // reset
      setSolicitanteNome("");
      setObservacao("");
      setItensReq([]);
      onClose();
    } catch (err: any) {
      console.error(err);

      showToast(
        err?.message || "Erro ao enviar requisição",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm text-muted">
          O órgão ou secretaria solicitante será identificado automaticamente com base no seu cadastro.
        </p>

        {/* Nome do solicitante */}
        <Input
          label="Solicitante"
          placeholder="Nome do solicitante"
          value={solicitanteNome}
          onChange={(e) => setSolicitanteNome(e.target.value)}
        />

        {/* Observação */}
        <Input
          label="Observação"
          placeholder="Opcional"
          value={observacao}
          onChange={(e) => setObservacao(e.target.value)}
        />

        {/* Itens */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-medium">Itens solicitados</h4>
            <Button onClick={addItem}>Adicionar item</Button>
          </div>

          {itensReq.map((item, idx) => (
            <div key={idx} className="grid grid-cols-2 gap-2">
              <Select
                label="Item"
                value={item.itemId}
                onChange={(e) =>
                  updateItem(idx, "itemId", e.target.value)
                }
                options={itens.map((i) => ({
                  value: i.id,
                  label: i.nome,
                }))}
              />

              <Input
                label="Quantidade"
                type="number"
                min={1}
                step={1}
                inputMode="numeric"
                value={item.quantidade || ""}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  if (!Number.isInteger(value) || value < 1) {
                    return;
                  }

                  updateItem(idx, "quantidade", value);
                }}
              />


            </div>
          ))}
        </div>

        {/* Ações */}
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>

          <LoadingButton
            className="btn-primary"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Enviando..." : "Enviar requisição"}
          </LoadingButton>
        </div>
      </div>
    </Modal>
  );
}
