"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Modal } from "@/src/components/ui/Modal";
import {
  listProcessosAdmin,
  publicarProcessoAdmin,
  deleteProcessoAdmin,
} from "@/src/services/licitacoesAdmin";
import { CriarProcessoModal } from "./modals/CriarProcessoModal";
//import "./style.css";

export default function LicitacoesAdminPage() {
  const { showToast } = useToast();

  const [processos, setProcessos] = useState<any[]>([]);
  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(10);
  const [totalPaginas, setTotalPaginas] = useState(1);

  const [modalCriar, setModalCriar] = useState(false);

  async function carregar() {
    const json = await listProcessosAdmin({ page: pagina, limit: limite });

    if (json.sucesso) {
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

  async function excluir(id: string) {
    if (!confirm("Deseja remover este processo?")) return;

    const resp = await deleteProcessoAdmin(id);
    if (resp.sucesso) {
      showToast("Processo removido", "success");
      carregar();
    } else {
      showToast("Erro ao remover", "error");
    }
  }

  return (
    <div className="licitacoes-admin">
      <div className="header">
        <h1>Licitações & Contratos</h1>
        <button className="btn-primary" onClick={() => setModalCriar(true)}>
          Nova Licitação
        </button>
      </div>

      {processos.length === 0 && (
        <p className="empty">Nenhum processo encontrado.</p>
      )}

      {processos.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Nº Processo</th>
              <th>Ano</th>
              <th>Objeto</th>
              <th>Status</th>
              <th>Ações</th>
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
                <td className="actions">
                  <a href={`/licitacoes/${p.id}`}>Detalhes</a>

                  {p.status === "RASCUNHO" && (
                    <button onClick={() => publicar(p.id)}>Publicar</button>
                  )}

                  <button className="btn-danger" onClick={() => excluir(p.id)}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Paginação */}
      {totalPaginas > 1 && (
        <div className="pagination">
          <button disabled={pagina <= 1} onClick={() => setPagina(pagina - 1)}>
            ◀
          </button>

          <span>
            {pagina} / {totalPaginas}
          </span>

          <button
            disabled={pagina >= totalPaginas}
            onClick={() => setPagina(pagina + 1)}
          >
            ▶
          </button>

          <select
            value={limite}
            onChange={(e) => {
              setPagina(1);
              setLimite(Number(e.target.value));
            }}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      )}

      {modalCriar && (
        <Modal open onClose={() => setModalCriar(false)}>
          <CriarProcessoModal
            onClose={() => setModalCriar(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}
    </div>
  );
}
