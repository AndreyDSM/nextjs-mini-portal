"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Modal } from "@/src/components/ui/Modal";
import {
  listProcessosAdmin,
  publicarProcessoAdmin,
  deleteProcessoAdmin,
} from "@/src/services/licitacoesAdmin";
import { CriarProcessoModal } from "../../../components/modules/licitacoes/CriarProcessoModal";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button/Button";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";


export default function LicitacoesAdminPage() {
  const { showToast } = useToast();

  const [processos, setProcessos] = useState<any[]>([]);
  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(10);
  const [totalPaginas, setTotalPaginas] = useState(1);

  const [modalCriar, setModalCriar] = useState(false);
  const [modalExcluir, setModalExcluir] = useState(false);
  const [processoSelecionado, setProcessoSelecionado] = useState<any | null>(null);

  async function carregar() {
    const json = await listProcessosAdmin({ page: pagina, limit: limite });

    if (json?.sucesso) {
      setProcessos(json.data);
      setTotalPaginas(json.pagination.totalPages);
    }
  }

  useEffect(() => {
    carregar();
  }, [pagina, limite]);

  async function publicar(id: string) {
    const resp = await publicarProcessoAdmin(id);

    if (resp.sucesso) {
      showToast("Processo publicado com sucesso", "success");
      carregar();
    } else {
      showToast(resp.erro || "Erro ao publicar", "error");
    }
  }

  function solicitarExclusao(processo: any) {
    setProcessoSelecionado(processo);
    setModalExcluir(true);
  }

  async function excluirConfirmado() {
    if (!processoSelecionado) return;

    const resp = await deleteProcessoAdmin(processoSelecionado.id);

    if (resp.sucesso) {
      showToast("Processo removido com sucesso", "success");
      setModalExcluir(false);
      setProcessoSelecionado(null);
      carregar();
    } else {
      showToast(resp.erro || "Erro ao remover processo", "error");
    }
  }

  return (
    <div className="licitacoes-admin space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Licitações & Contratos</h1>

        <button className="btn-primary" onClick={() => setModalCriar(true)}>
          Nova Licitação
        </button>
      </div>

      {/* LISTA */}
      {processos.length === 0 && (
        <p className="text-sm text-gray-500">Nenhum processo encontrado.</p>
      )}

      {processos.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Nº Processo</th>
              <th>Ano</th>
              <th>Objeto</th>
              <th>Status</th>
              <th className="text-right">Ações</th>
            </tr>
          </thead>

          <tbody>
            {processos.map((p) => (
              <tr key={p.id}>
                <td>{p.numeroProcesso}</td>
                <td>{p.ano}</td>
                <td>{p.objeto}</td>
                <td>
                  <span className={`badge badge-${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>

                <td className="flex gap-2 justify-end">
                  <Link href={`/dashboard/licitacoes_contratos/${p.id}`}>
                    <Button variant="outline">
                      Detalhes
                    </Button>
                  </Link>



                  {p.status === "RASCUNHO" && (
                    <Button variant="outline" onClick={() => publicar(p.id)}>Publicar</Button>
                  )}

                  <Button
                    variant="danger"
                    onClick={() => solicitarExclusao(p)}
                  >
                    Excluir
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      )}
      {processos.length > 0 && (
        <>
          <table className="table">
            {/* tabela */}
          </table>

          <Pagination
            pagina={pagina}
            totalPaginas={totalPaginas}
            limite={limite}
            onPageChange={(novaPagina) => setPagina(novaPagina)}
            onLimitChange={(novoLimite) => {
              setPagina(1);
              setLimite(novoLimite);
            }}
          />
        </>
      )}



      {/* MODAL CRIAR */}
      {modalCriar && (
        <Modal open onClose={() => setModalCriar(false)}>
          <CriarProcessoModal
            onClose={() => setModalCriar(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {/* MODAL CONFIRMAR EXCLUSÃO */}
      {modalExcluir && processoSelecionado && (
        <Modal open onClose={() => setModalExcluir(false)} width="420px">
          <h2 className="text-lg font-semibold mb-2">
            Confirmar exclusão
          </h2>

          <p className="text-sm text-gray-600 mb-4">
            Tem certeza que deseja excluir o processo{" "}
            <strong>
              {processoSelecionado.numeroProcesso}/{processoSelecionado.ano}
            </strong>
            ?
          </p>

          <div className="flex justify-end gap-2">
            <button
              className="btn-cancel"
              onClick={() => setModalExcluir(false)}
            >
              Cancelar
            </button>

            <button
              className="btn-danger"
              onClick={excluirConfirmado}
            >
              Excluir
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
