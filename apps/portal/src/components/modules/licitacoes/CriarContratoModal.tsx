"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { createContratoAdmin } from "@/src/services/licitacoesAdmin";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { Input } from "../../ui/Input/input";

function money(value: unknown): string {
  const n = Number(value ?? 0);
  return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
}

export function CriarContratoModal({
  processo,
  propostaVencedora,
  onClose,
  onSuccess,
}: {
  processo: any;
  propostaVencedora: any;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    numeroContrato: "",
    dataAssinatura: "",
    inicioVigencia: "",
    fimVigencia: "",
  });

  async function salvar() {
    if (!form.numeroContrato || !form.dataAssinatura || !form.inicioVigencia) {
      showToast("Preencha os campos obrigatórios", "error");
      return;
    }

    setLoading(true);

    const payload = {
      processoId: processo.id,
      fornecedorId: propostaVencedora.fornecedorId ?? undefined,
      fornecedorNome: propostaVencedora.participante.razaoSocial,
      fornecedorDocumento: propostaVencedora.participante.documento,
      numeroContrato: form.numeroContrato,
      valor: Number(propostaVencedora.valor),
      dataAssinatura: form.dataAssinatura,
      inicioVigencia: form.inicioVigencia,
      fimVigencia: form.fimVigencia || undefined,
    };

    const res = await createContratoAdmin(payload);

    setLoading(false);

    if (res.sucesso) {
      showToast("Contrato criado com sucesso", "success");
      onSuccess();
      onClose();
    } else {
      showToast(res.erro ?? "Erro ao criar contrato", "error");
    }
  }

  return (
    <div className="w-full max-w-xl space-y-4">
      <h2 className="text-lg font-semibold">Criar Contrato</h2>

      {/* 🔹 RESUMO DA PROPOSTA */}
      <div className="rounded bg-slate-50 p-3 text-sm space-y-1">
        <p>
          <strong>Fornecedor:</strong>{" "}
          {propostaVencedora.participante.razaoSocial}
        </p>
        <p>
          <strong>Documento:</strong>{" "}
          {propostaVencedora.participante.documento}
        </p>
        <p>
          <strong>Valor do contrato:</strong>{" "}
          {money(propostaVencedora.valor)}
        </p>
      </div>

      {/* 🔹 FORMULÁRIO */}
      <Input
        label="Número do contrato"
        placeholder="Informe o número do contrato"
        value={form.numeroContrato}
        onChange={(e) =>
          setForm({ ...form, numeroContrato: e.target.value })
        }
      />

      <Input
        type="date"
        className="input"
        label="Data de assinatura"
        value={form.dataAssinatura}
        onChange={(e) =>
          setForm({ ...form, dataAssinatura: e.target.value })
        }
      />

      <Input
        type="date"
        className="input"
        label="Início da vigência"
        value={form.inicioVigencia}
        onChange={(e) =>
          setForm({ ...form, inicioVigencia: e.target.value })
        }
      />

      <Input
        type="date"
        className="input"
        label="Fim da vigência (opcional)"
        value={form.fimVigencia}
        onChange={(e) =>
          setForm({ ...form, fimVigencia: e.target.value })
        }
      />

      {/* 🔹 AÇÕES */}
      <div className="flex justify-end gap-2 pt-2">
        <Button className="btn-secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={salvar} disabled={loading}>
          Criar contrato
        </Button>
      </div>
    </div>
  );
}
