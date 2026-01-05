"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Button } from "@/src/components/ui/Button/Button";
import { Input } from "@/src/components/ui/Input/input";
import { Modal } from "@/src/components/ui/Modal";
import { CurrencyInput } from "@/src/components/ui/Input/CurrencyInput";
import { Select } from "@/src/components/ui/Input/select";
import { formatCurrencyBR } from "@/src/core/utils/utils";


import {
  listItensAdmin,
  createItemAdmin,
  deleteItemAdmin,
} from "@/src/services/licitacoesAdmin";

import { ExcluirItemModal } from "./ExcluirItemModal";

export function ItensModal({
  processo,
  onClose,
  onSuccess,
}: {
  processo: any;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();

  const [itens, setItens] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [itemExcluir, setItemExcluir] = useState<any | null>(null);

  const processoPublicado = processo.status === "PUBLICADO";

  const [form, setForm] = useState({
    descricao: "",
    quantidade: "",
    unidade: "",
    valorEstimado: 0,
    loteId: "",
  });

  async function carregarItens() {
    const resp = await listItensAdmin(processo.id);
    if (resp?.sucesso) {
      setItens(resp.data || []);
    }
  }

  useEffect(() => {
    carregarItens();
  }, []);

  async function criarItem() {
    if (
      !form.descricao ||
      !form.quantidade ||
      !form.unidade ||
      form.valorEstimado <= 0
    ) {
      showToast("Preencha todos os campos corretamente", "error");
      return;
    }

    setLoading(true);

    const resp = await createItemAdmin(processo.id, {
      descricao: form.descricao,
      quantidade: Number(form.quantidade),
      unidade: form.unidade,
      valorEstimado: Number(form.valorEstimado),
      loteId: form.loteId || null,
    });

    if (resp?.sucesso) {
      showToast("Item criado com sucesso", "success");
      setForm({
        descricao: "",
        quantidade: "",
        unidade: "",
        valorEstimado: 0,
        loteId: "",
      });
      await carregarItens();
      onSuccess();
    } else {
      showToast(resp?.erro || "Erro ao criar item", "error");
    }

    setLoading(false);
  }

  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }

  async function confirmarExclusao() {
    if (!itemExcluir) return;

    setLoading(true);

    const resp = await deleteItemAdmin(processo.id, itemExcluir.id);

    if (resp?.sucesso) {
      showToast("Item excluído com sucesso", "success");
      setItemExcluir(null);
      await carregarItens();
      onSuccess();
    } else {
      showToast(resp?.erro || "Erro ao excluir item", "error");
    }

    setLoading(false);
  }

  const loteOptions = processo.lotes.map((l: any) => ({
    value: l.id,
    label: `Lote ${l.numero}`,
  }));

  return (
    <>
      <div className="w-full max-w-4xl">
        <h2 className="text-lg font-semibold mb-4">
          Itens do processo
        </h2>

        {/* FORMULÁRIO */}
        {!processoPublicado && (
          <div className="section-card mb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Descrição"
                value={form.descricao}
                onChange={(e) =>
                  setForm({ ...form, descricao: e.target.value })
                }
              />

              <Input
                label="Quantidade"
                type="number"
                value={form.quantidade}
                onChange={(e) =>
                  setForm({ ...form, quantidade: e.target.value })
                }
              />

              <Input
                label="Unidade"
                value={form.unidade}
                onChange={(e) =>
                  setForm({ ...form, unidade: e.target.value })
                }
              />

              <CurrencyInput
                label="Valor estimado"
                value={form.valorEstimado}
                onChange={(v) =>
                  setForm({ ...form, valorEstimado: v })
                }
              />

              <Select
                label="Lote"
                value={form.loteId}
                onChange={(e) =>
                  setForm({ ...form, loteId: e.target.value })
                }
                options={loteOptions}
              />
            </div>

            <div className="mt-4 flex justify-end">
              <Button onClick={criarItem} disabled={loading}>
                {loading ? "Salvando..." : "Adicionar Item"}
              </Button>
            </div>
          </div>
        )}

        {/* LISTAGEM */}
        {itens.length === 0 && (
          <p className="text-sm text-slate-500">
            Nenhum item cadastrado.
          </p>
        )}

        {itens.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Qtd</th>
                <th>Unidade</th>
                <th>Valor</th>
                <th>Lote</th>
                {!processoPublicado && <th>Ações</th>}
              </tr>
            </thead>
            <tbody>
              {itens.map((item) => (
                <tr key={item.id}>
                  <td>{item.descricao}</td>
                  <td>{item.quantidade}</td>
                  <td>{item.unidade}</td>
                  <td>{money(item.valorEstimado)}</td>
                  <td>
                    {item.lote
                      ? `Lote ${item.lote.numero}`
                      : "—"}
                  </td>
                  {!processoPublicado && (
                    <td>
                      <Button
                        className="btn-danger"
                        onClick={() => setItemExcluir(item)}
                      >
                        Excluir
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-6 flex justify-end">
          <Button className="btn-secondary" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>

      {/* MODAL EXCLUSÃO */}
      {itemExcluir && (
        <Modal open onClose={() => setItemExcluir(null)}>
          <ExcluirItemModal
            item={itemExcluir}
            loading={loading}
            onClose={() => setItemExcluir(null)}
            onConfirm={confirmarExclusao}
          />
        </Modal>
      )}
    </>
  );
}
