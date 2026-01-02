"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Button } from "@/src/components/ui/Button/Button";
import { Input } from "@/src/components/ui/Input/input";
import { Modal } from "@/src/components/ui/Modal";

import {
  listLotesAdmin,
  createLoteAdmin,
  deleteLoteAdmin,
} from "@/src/services/licitacoesAdmin";

import { ExcluirLoteModal } from "./ExcluirLoteModal";

export function LotesModal({
  processo,
  onClose,
  onSuccess,
}: {
  processo: any;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();

  const [lotes, setLotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [loteExcluir, setLoteExcluir] = useState<any | null>(null);

  const [form, setForm] = useState({
    numero: "",
    descricao: "",
  });

  const processoPublicado = processo.status === "PUBLICADO";

  async function carregarLotes() {
    const resp = await listLotesAdmin(processo.id);
    if (resp.sucesso) {
      setLotes(resp.data);
    }
  }

  useEffect(() => {
    carregarLotes();
  }, []);

  async function criarLote() {
    if (!form.numero || !form.descricao) {
      showToast("Preencha todos os campos", "error");
      return;
    }

    setLoading(true);

    const resp = await createLoteAdmin(processo.id, {
      numero: Number(form.numero),
      descricao: form.descricao,
    });

    if (resp.sucesso) {
      showToast("Lote criado com sucesso", "success");
      setForm({ numero: "", descricao: "" });
      carregarLotes();
      onSuccess();
    } else {
      showToast(resp.erro || "Erro ao criar lote", "error");
    }

    setLoading(false);
  }

  async function confirmarExclusao() {
    if (!loteExcluir) return;

    setLoading(true);

    const resp = await deleteLoteAdmin(processo.id, loteExcluir.id);

    if (resp.sucesso) {
      showToast("Lote removido com sucesso", "success");
      setLoteExcluir(null);
      carregarLotes();
      onSuccess();
    } else {
      showToast(resp.erro || "Erro ao remover lote", "error");
    }

    setLoading(false);
  }

  return (
    <>
      <div className="w-full max-w-xl">
        <h2 className="text-lg font-semibold mb-4">
          Lotes do processo
        </h2>

        {/* 🔹 FORMULÁRIO */}
        {!processoPublicado && (
          <div className="section-card mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Número do Lote"
                type="number"
                value={form.numero}
                onChange={(e) =>
                  setForm({ ...form, numero: e.target.value })
                }
              />

              <Input
                label="Descrição"
                value={form.descricao}
                onChange={(e) =>
                  setForm({ ...form, descricao: e.target.value })
                }
              />
            </div>

            <div className="mt-4 flex justify-end">
              <Button onClick={criarLote} disabled={loading}>
                {loading ? "Salvando..." : "Adicionar Lote"}
              </Button>
            </div>
          </div>
        )}

        {/* 🔹 LISTAGEM */}
        {lotes.length === 0 && (
          <p className="text-sm text-slate-500">
            Nenhum lote cadastrado.
          </p>
        )}

        {lotes.length > 0 && (
          <div className="space-y-2">
            {lotes.map((lote) => (
              <div
                key={lote.id}
                className="flex items-center justify-between border rounded-md p-3"
              >
                <div>
                  <strong>Lote {lote.numero}</strong>
                  <p className="text-sm text-slate-600">
                    {lote.descricao}
                  </p>
                </div>

                {!processoPublicado && (
                  <Button
                    className="btn-danger"
                    onClick={() => setLoteExcluir(lote)}
                  >
                    Excluir
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Button className="btn-secondary" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>

      {/* 🔥 MODAL DE EXCLUSÃO */}
      {loteExcluir && (
        <Modal open onClose={() => setLoteExcluir(null)}>
          <ExcluirLoteModal
            lote={loteExcluir}
            loading={loading}
            onClose={() => setLoteExcluir(null)}
            onConfirm={confirmarExclusao}
          />
        </Modal>
      )}
    </>
  );
}
