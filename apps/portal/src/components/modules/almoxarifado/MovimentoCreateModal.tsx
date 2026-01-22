"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { Select } from "@/components/ui/Input/select";
import { Input } from "@/components/ui/Input/input";
import { Button } from "@/components/ui/Button/Button";
import { useEffect, useState } from "react";
import { useToast } from "@ui/toast";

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
  const { showToast } = useToast();

  const [tipo, setTipo] = useState<TipoMovimento>("ENTRADA");
  const [itemId, setItemId] = useState("");
  const [localId, setLocalId] = useState("");
  const [quantidade, setQuantidade] = useState("");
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

  function resetForm() {
    setTipo("ENTRADA");
    setItemId("");
    setLocalId("");
    setQuantidade("");
    setObservacao("");
  }
  

  useEffect(() => {
    if (open) {
      resetForm();
    }
  }, [open]);

  async function handleSubmit() {
    // 🔒 Validações front
    if (!itemId) {
      showToast("Selecione um item", "warning");
      return;
    }

    if (!localId) {
      showToast("Selecione um local", "warning");
      return;
    }

    const qtd = Number(quantidade);

    if (!Number.isInteger(qtd) || qtd <= 0) {
      showToast("Informe uma quantidade válida maior que zero", "warning");
      return;
    }

    const payload = {
      itemId,
      localId,
      quantidade: qtd,
      observacao: observacao.trim() || undefined,
    };

    let res;

    if (tipo === "ENTRADA") res = await movimentoEntrada(payload);
    if (tipo === "SAIDA") res = await movimentoSaida(payload);
    if (tipo === "AJUSTE") res = await movimentoAjuste(payload);

    if (!res?.sucesso) {
      switch (res?.erro) {
        case "ESTOQUE_INSUFICIENTE":
          showToast(
            "Estoque insuficiente no local selecionado para essa saída",
            "warning"
          );
          break;
    
        case "SALDO_NEGATIVO_INVALIDO":
          showToast("O saldo não pode ficar negativo", "error");
          break;
    
        case "DADOS_INVALIDOS":
          showToast("Dados inválidos. Verifique os campos", "error");
          break;
    
        default:
          showToast(
            res?.erro || "Erro ao registrar movimentação",
            "error"
          );
      }
      return;
    }
    
    showToast("Movimentação registrada com sucesso", "success");
    resetForm();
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
          label="Quantidade"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={quantidade}
          onChange={(e) => {
            if (/^\d*$/.test(e.target.value)) {
              setQuantidade(e.target.value);
            }
          }}
        />

        <Input
          label="Observação"
          placeholder="Opcional"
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
