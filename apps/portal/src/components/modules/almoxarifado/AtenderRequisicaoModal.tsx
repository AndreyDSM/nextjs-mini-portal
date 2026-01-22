"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal/Modal";
import { Select } from "@/components/ui/Input/select";
import { Input } from "@/components/ui/Input/input";
import { Button } from "@/components/ui/Button/Button";
import { useToast } from "@ui/toast";
import type { RequisicaoDTO } from "@/types/almoxarifado";

/* ============================
 * TIPOS
 * ============================ */

type AtendimentoItem = {
  itemId: string;
  localId: string;
  quantidade: number;
};

type LocalOption = {
  id: string;
  nome: string;
};

type Props = {
  open: boolean;
  requisicao: RequisicaoDTO;
  locais: LocalOption[];
  onClose: () => void;
  onConfirm: (payload: {
    itens: AtendimentoItem[];
    observacao?: string;
  }) => Promise<void>;
};

/* ============================
 * COMPONENTE
 * ============================ */

export default function AtenderRequisicaoModal({
  open,
  requisicao,
  locais,
  onClose,
  onConfirm,
}: Props) {
  const [observacao, setObservacao] = useState("");
  const { showToast } = useToast();

  /**
   * Inicializa itens de atendimento com base na requisição
   */
  const [itensAtendimento, setItensAtendimento] = useState<
    AtendimentoItem[]
  >(
    requisicao.itens.map((item) => ({
      itemId: item.itemId,
      localId: "",
      quantidade:
        item.quantidadeSolicitada - item.quantidadeAtendida,
    }))
  );

  function updateItem(
    index: number,
    field: keyof AtendimentoItem,
    value: string | number
  ) {
    const copy = [...itensAtendimento];
    copy[index] = { ...copy[index], [field]: value };
    setItensAtendimento(copy);
  }

  async function handleConfirm() {
    const invalido = itensAtendimento.some(
      (i) => !i.localId || i.quantidade <= 0
    );

    if (invalido) {
      showToast("Informe local e quantidade válida para todos os itens.", "error");
      return;
    }

    await onConfirm({
      itens: itensAtendimento,
      observacao: observacao || undefined,
    });

    onClose();
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">
          Atendimento da Requisição
        </h3>

        {/* ITENS */}
        <div className="space-y-4">
          {requisicao.itens.map((item, index) => {
            const restante =
              item.quantidadeSolicitada - item.quantidadeAtendida;

            if (restante <= 0) return null;

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end"
              >
                <div>
                  <div className="font-medium">
                    {item.item.nome}
                  </div>
                  <div className="text-xs text-slate-500">
                    Solicitado: {item.quantidadeSolicitada} | Atendido:{" "}
                    {item.quantidadeAtendida}
                  </div>
                </div>

                <Select
                  label="Local"
                  value={itensAtendimento[index].localId}
                  onChange={(e) =>
                    updateItem(index, "localId", e.target.value)
                  }
                  options={locais.map((l) => ({
                    value: l.id,
                    label: l.nome,
                  }))}
                />

                <Input
                  label="Quantidade"
                  min={1}
                  max={restante}
                  value={itensAtendimento[index].quantidade}
                  onChange={(e) =>
                    updateItem(
                      index,
                      "quantidade",
                      Number(e.target.value)
                    )
                  }
                />
              </div>
            );
          })}
        </div>

        {/* OBSERVAÇÃO */}
        <Input
          label="Observação"
          placeholder="Opcional"
          value={observacao}
          onChange={(e) => setObservacao(e.target.value)}
        />

        {/* AÇÕES */}
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <Button className="btn-primary" onClick={handleConfirm}>
            Confirmar Atendimento
          </Button>
        </div>
      </div>
    </Modal>
  );
}
