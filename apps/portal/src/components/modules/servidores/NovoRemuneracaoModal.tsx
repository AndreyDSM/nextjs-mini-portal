"use client";

import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { Button } from "@/src/components/ui/Button/Button";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { useState } from "react";
import { criarRemuneracaoAdmin } from "@/src/services/servidoresRemuneracao";
import { CurrencyInput } from "../../ui/Input/CurrencyInput";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { listVinculosServidorAdmin } from "@/src/services/servidoresRemuneracao";
import { useEffect } from "react";
import { Select } from "../../ui/Input/select";

type TipoItem = "VENCIMENTO" | "GRATIFICACAO" | "DESCONTO";

type ItemRemuneracaoForm = {
  tipo: TipoItem;
  nome: string;
  valor: string;
};

interface Props {
  open: boolean;
  servidorId: string;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
}



export default function NovaRemuneracaoModal({
  open,
  servidorId,
  onClose,
  onSaved,
}: Props) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [vinculos, setVinculos] = useState<any[]>([]);
  const [vinculoId, setVinculoId] = useState("");

  useEffect(() => {
    if (!open) return;

    async function carregarVinculos() {
      try {
        const res = await listVinculosServidorAdmin(servidorId, 1, 50);

        if (!res?.sucesso) {
          showToast("Erro ao carregar vínculos do servidor", "error");
          return;
        }

        setVinculos(res.data || []);
      } catch {
        showToast("Erro ao carregar vínculos", "error");
      }
    }

    carregarVinculos();
  }, [open, servidorId]);


  const [form, setForm] = useState({
    ano: "",
    mes: "",
    vinculoId: "",
    itens: [] as ItemRemuneracaoForm[],
  });

  function adicionarItem(tipo: TipoItem) {
    setForm(prev => ({
      ...prev,
      itens: [...prev.itens, { tipo, nome: "", valor: "" }],
    }));
  }

  function removerItem(index: number) {
    setForm(prev => ({
      ...prev,
      itens: prev.itens.filter((_, i) => i !== index),
    }));
  }

  function atualizarItem(
    index: number,
    campo: "nome" | "valor",
    valor: string
  ) {
    const itens = [...form.itens];
    itens[index] = { ...itens[index], [campo]: valor };
    setForm({ ...form, itens });
  }

  const remuneracaoBruta = form.itens
    .filter(i => i.tipo !== "DESCONTO")
    .reduce((sum, i) => sum + Number(i.valor || 0), 0);

  const descontos = form.itens
    .filter(i => i.tipo === "DESCONTO")
    .reduce((sum, i) => sum + Number(i.valor || 0), 0);

  const remuneracaoLiquida = remuneracaoBruta - descontos;

  async function handleSubmit() {

    if (!vinculoId) {
      showToast("Selecione o vínculo do servidor", "error");
      return;
    }

    const mesNum = Number(form.mes);

    if (!/^\d{2}$/.test(form.mes) || mesNum < 1 || mesNum > 12) {
      showToast("Mês inválido. Use valores de 01 a 12", "error");
      return;
    }


    if (!/^\d{4}$/.test(form.ano)) {
      showToast("Ano deve conter exatamente 4 dígitos", "error");
      return;
    }

    if (!form.ano || !form.mes || form.itens.length === 0) {
      showToast("Preencha competência e itens", "error");
      return;
    }

    setLoading(true);
    try {
      await criarRemuneracaoAdmin({
        vinculoId,
        ano: Number(form.ano),
        mes: Number(form.mes),
        remuneracaoBruta,
        descontos,
        remuneracaoLiquida,
        itens: form.itens.map(i => ({
          tipo: i.tipo,
          nome: i.nome,
          valor: Math.max(0, Number(i.valor) || 0),
        })),
      });

      showToast("Remuneração criada com sucesso", "success");
      onClose();
      await onSaved();
    } catch {
      showToast("Erro ao criar remuneração", "error");
    } finally {
      setLoading(false);
    }
  }

  const vinculoOptions = vinculos.map((v) => ({
    value: v.id,
    label: `${v.orgao?.nome} — ${v.cargo?.nome} (${v.tipoVinculo})`,
  }));


  return (
    <Modal open={open} onClose={onClose} width="900px">
      <h2 className="text-lg font-semibold mb-4">Nova remuneração</h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="mt-2">
          <label className="text-sm font-medium">Vínculo</label>

          <Select
            value={vinculoId}
            onChange={(e) => setVinculoId(e.target.value)}
            options={vinculoOptions}
            error={!vinculoId ? "Selecione o vínculo do servidor" : undefined}
          />

        </div>

        <Input
          label="Ano"
          type="text"
          inputMode="numeric"
          maxLength={4}
          value={form.ano}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (v.length <= 4) {
              setForm({ ...form, ano: v });
            }
          }}
        />

        <Input
          label="Mês"
          type="text"
          inputMode="numeric"
          maxLength={2}
          value={form.mes}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (v.length <= 2) {
              setForm({ ...form, mes: v });
            }
          }}
        />

      </div>

      <h3 className="text-sm font-semibold mt-6 mb-2">
        Itens da remuneração
      </h3>

      <div className="space-y-2">
        {form.itens.map((item, index) => (
          <div key={index} className="grid grid-cols-12 gap-2">
            <div className="col-span-2 text-xs font-medium">
              {item.tipo}
            </div>

            <div className="col-span-6">
              <Input
                placeholder="Descrição"
                value={item.nome}
                onChange={e =>
                  atualizarItem(index, "nome", e.target.value)
                }
              />
            </div>

            <div className="col-span-3">
              <CurrencyInput
                value={Number(item.valor || 0)}
                onChange={(v) => atualizarItem(index, "valor", String(v))}
                placeholder="Valor"
              />

            </div>

            <div className="col-span-1">
              <Button
                variant="danger"
                onClick={() => removerItem(index)}
              >
                ✕
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-3">
        <Button onClick={() => adicionarItem("VENCIMENTO")}>
          + Vencimento
        </Button>
        <Button onClick={() => adicionarItem("GRATIFICACAO")}>
          + Gratificação
        </Button>
        <Button onClick={() => adicionarItem("DESCONTO")}>
          + Desconto
        </Button>
      </div>

      <div className="mt-6 text-sm space-y-1">
        <div>
          Bruta: <b>{formatCurrencyBR(remuneracaoBruta)}</b>
        </div>
        <div>
          Descontos: <b>{formatCurrencyBR(descontos)}</b>
        </div>
        <div>
          Líquida: <b>{formatCurrencyBR(remuneracaoLiquida)}</b>
        </div>
      </div>


      <div className="flex justify-end gap-2 mt-6">
        <Button className="btn-cancel" onClick={onClose}>
          Cancelar
        </Button>
        <LoadingButton
          loading={loading}
          className="btn-primary"
          onClick={handleSubmit}
        >
          Salvar remuneração
        </LoadingButton>
      </div>
    </Modal>
  );
}
