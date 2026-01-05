"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { createAditivoContratoAdmin } from "@/src/services/licitacoesAdmin";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { CurrencyInput } from "@/src/components/ui/Input/CurrencyInput";
import { Input } from "@/src/components/ui/Input/input";

export function CriarAditivoModal({
  contrato,
  tipo,
  onClose,
  onSuccess,
}: {
  contrato: any;
  tipo: "prazo" | "acrescimo" | "supressao";
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();

  const [valorAjuste, setValorAjuste] = useState(0);
  const [novaDataFim, setNovaDataFim] = useState("");

  async function salvar() {
    const payload: any = {};

    // 🕒 PRORROGAÇÃO
    if (tipo === "prazo") {
      if (!novaDataFim) {
        showToast("Informe a nova data final", "error");
        return;
      }

      payload.tipo = "Prorrogação de prazo";
      payload.novaDataFim = novaDataFim;
    }

    // ➕ ACRÉSCIMO
    if (tipo === "acrescimo") {
      if (!valorAjuste || valorAjuste <= 0) {
        showToast("Informe um valor válido para acréscimo", "error");
        return;
      }

      payload.tipo = "Acréscimo de valor";
      payload.valorAjuste = valorAjuste;
    }

    // ➖ SUPRESSÃO (sempre negativa)
    if (tipo === "supressao") {
      if (!valorAjuste || valorAjuste <= 0) {
        showToast("Informe um valor válido para supressão", "error");
        return;
      }

      payload.tipo = "Supressão de valor e ajuste de prazo";
      payload.valorAjuste = -Math.abs(valorAjuste);

      if (novaDataFim) payload.novaDataFim = novaDataFim;
    }

    const res = await createAditivoContratoAdmin(contrato.id, payload);

    if (res.sucesso) {
      showToast("Aditivo criado com sucesso", "success");
      onSuccess();
      onClose();
    } else {
      showToast(res.erro ?? "Erro ao criar aditivo", "error");
    }
  }

  return (
    <div className="w-full max-w-md space-y-4">
      <h2 className="text-lg font-semibold">Novo Aditivo</h2>

      {(tipo === "acrescimo" || tipo === "supressao") && (
        <CurrencyInput
          label={
            tipo === "acrescimo"
              ? "Valor do acréscimo"
              : "Valor da supressão"
          }
          value={valorAjuste}
          onChange={(v) => setValorAjuste(Number(v))}
        />
      )}

      {(tipo === "prazo" || tipo === "supressao") && (
        <Input
          type="date"
          label="Nova data final"
          value={novaDataFim}
          onChange={(e) => setNovaDataFim(e.target.value)}
        />
      )}

      <div className="flex justify-end gap-2">
        <Button className="btn-secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={salvar}>Salvar aditivo</Button>
      </div>
    </div>
  );
}
