"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Input } from "@/components/ui/Input/input";
import { Button } from "@/components/ui/Button/Button";
import { useState } from "react";
import type { EstoqueDTO } from "@/types/almoxarifado";

type Props = {
  open: boolean;
  estoque: EstoqueDTO;
  onClose: () => void;
  onSubmit: (data: {
    itemId: string;
    localId: string;
    quantidade: number;
    observacao?: string;
  }) => Promise<void>;
};

export default function EstoqueAjusteModal({
  open,
  estoque,
  onClose,
  onSubmit,
}: Props) {
  const [quantidade, setQuantidade] = useState<number>(estoque.quantidade);
  const [observacao, setObservacao] = useState("");

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <h3 className="font-medium">Ajuste de estoque</h3>

        <p className="text-sm text-slate-500">
          Item: <strong>{estoque.item.nome}</strong><br />
          Local: <strong>{estoque.local.nome}</strong><br />
          Quantidade atual: <strong>{estoque.quantidade}</strong>
        </p>

        <Input
          type="number"
          label="Quantidade correta"
          value={quantidade}
          onChange={(e) => setQuantidade(Number(e.target.value))}
        />

        <Input
          label="Observação"
          value={observacao}
          onChange={(e) => setObservacao(e.target.value)}
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <Button
            className="btn-primary"
            onClick={() =>
              onSubmit({
                itemId: estoque.item.id,
                localId: estoque.local.id,
                quantidade,
                observacao,
              })
            }
          >
            Confirmar ajuste
          </Button>
        </div>
      </div>
    </Modal>
  );
}
