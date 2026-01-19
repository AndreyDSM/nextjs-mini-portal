"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Select } from "@/components/ui/Input/select";
import { Input } from "@/components/ui/Input/input";
import { Button } from "@/components/ui/Button/Button";
import { useEffect, useState } from "react";

import {
  movimentoEntrada,
  movimentoSaida,
  movimentoAjuste,
  listItensAdmin,
  listLocaisAdmin,
} from "@/services/almoxarifado";

type TipoMovimento = "ENTRADA" | "SAIDA" | "AJUSTE";

export default function MovimentoCreateModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [tipo, setTipo] = useState<TipoMovimento>("ENTRADA");
  const [itemId, setItemId] = useState("");
  const [localId, setLocalId] = useState("");
  const [quantidade, setQuantidade] = useState(0);
  const [observacao, setObservacao] = useState("");

  const [itens, setItens] = useState<any[]>([]);
  const [locais, setLocais] = useState<any[]>([]);

  useEffect(() => {
    listItensAdmin({ page: 1, limit: 100 }).then((r) =>
      setItens(r.data ?? [])
    );
    listLocaisAdmin({ page: 1, limit: 100 }).then((r) =>
      setLocais(r.data ?? [])
    );
  }, []);

  async function handleSubmit() {
    const payload = { itemId, localId, quantidade, observacao };

    if (tipo === "ENTRADA") await movimentoEntrada(payload);
    if (tipo === "SAIDA") await movimentoSaida(payload);
    if (tipo === "AJUSTE") await movimentoAjuste(payload);

    onClose();
    onSuccess();
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <h3 className="font-medium">Nova movimentação</h3>

        <Select
          label="Tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as TipoMovimento)}
          options={[
            { value: "ENTRADA", label: "Entrada" },
            { value: "SAIDA", label: "Saída" },
            { value: "AJUSTE", label: "Ajuste" },
          ]}
        />

        <Select
          label="Item"
          value={itemId}
          onChange={(e) => setItemId(e.target.value)}
          options={itens.map((i) => ({
            value: i.id,
            label: i.nome,
          }))}
        />

        <Select
          label="Local"
          value={localId}
          onChange={(e) => setLocalId(e.target.value)}
          options={locais.map((l) => ({
            value: l.id,
            label: l.nome,
          }))}
        />

        <Input
          type="number"
          label="Quantidade"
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

          <Button className="btn-primary" onClick={handleSubmit}>
            Confirmar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
