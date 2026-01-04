"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { listAditivosContratoAdmin } from "@/src/services/licitacoesAdmin";
import { CriarAditivoModal } from "./CriarAditivoModal";
import { Modal } from "@/src/components/ui/Modal";
import { formatCurrencyBR } from "@/src/core/utils/utils";

export function AditivosModal({
  contrato,
  onClose,
}: {
  contrato: any;
  onClose: () => void;
}) {
  const [aditivos, setAditivos] = useState<any[]>([]);
  const [modal, setModal] = useState<null | "prazo" | "acrescimo" | "supressao">(null);

  async function carregar() {
    const res = await listAditivosContratoAdmin(contrato.id);
    if (res.sucesso) setAditivos(res.data);
  }

  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="w-full max-w-5xl">
      <h2 className="text-lg font-semibold mb-1">Aditivos do Contrato</h2>
      <p className="text-sm text-slate-500 mb-4">
        Contrato nº {contrato.numeroContrato}
      </p>

      {/* AÇÕES */}
      <div className="flex gap-2 mb-4">
        <Button onClick={() => setModal("prazo")}>Prorrogar prazo</Button>
        <Button onClick={() => setModal("acrescimo")}>Acréscimo de valor</Button>
        <Button onClick={() => setModal("supressao")}>Supressão</Button>
      </div>

      {/* LISTAGEM */}
      {aditivos.length === 0 ? (
        <p className="text-sm text-slate-500">Nenhum aditivo registrado.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Ajuste</th>
              <th>Nova vigência</th>
              <th>Criado em</th>
            </tr>
          </thead>
          <tbody>
            {aditivos.map((a) => (
              <tr key={a.id}>
                <td>{a.tipo}</td>
                <td>
                {money(a.valorAjuste)}
                </td>
                <td>
                  {a.novaDataFim
                    ? new Date(a.novaDataFim).toLocaleDateString("pt-BR")
                    : "-"}
                </td>
                <td>
                  {new Date(a.criadoEm).toLocaleDateString("pt-BR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="mt-6 flex justify-end">
        <Button className="btn-secondary" onClick={onClose}>Fechar</Button>
      </div>

      {/* MODAIS */}
      {modal && (
        <Modal open onClose={() => setModal(null)}>
          <CriarAditivoModal
            contrato={contrato}
            tipo={modal}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>
      )}
    </div>
  );
}
