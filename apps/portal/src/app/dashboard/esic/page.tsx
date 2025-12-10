"use client";

import "./style.css";
import { SetStateAction, useEffect, useState } from "react";
import { Modal } from "@/src/components/ui/Modal";

import {
  listEsicAdmin, encerrarEsicPedido
} from "@/src/services/esic";


import PedidoModalResponder from "@/src/components/modules/esic/PedidoModalResponder";
import PedidoModalProrrogar from "@/src/components/modules/esic/PedidoModalProrrogar";
import PedidoModalNegar from "@/src/components/modules/esic/PedidoModalNegar";
import PedidoModalEncerrar from "@/src/components/modules/esic/PedidoModalEncerrar";
import PedidoModalDetalhe from "@/src/components/modules/esic/PedidoModalDetalhe";
import ConfirmEncerrarModal from "@/src/components/modules/esic/ConfirmEncerrarModal";
import PedidoModalHistorico from "@/src/components/modules/esic/PedidoModalHistorico";
import ActionsMenu from "@/src/components/ui/Menu/ActionsMenu";

import type { EsicPedido } from "@/src/types/esic";
import { Input } from "@/src/components/ui/Input/input";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";

export default function EsicAdminPage() {
  const [pedidos, setPedidos] = useState<EsicPedido[]>([]);
  const [loading, setLoading] = useState(true);

  // filtros
  const [statusFiltro, setStatusFiltro] = useState("");
  const [search, setSearch] = useState("");

  // paginação
  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(10);
  const [totalPaginas, setTotalPaginas] = useState(1);

  // modais
  const [selected, setSelected] = useState<EsicPedido | null>(null);
  const [modal, setModal] = useState<string | null>(null);

  async function carregar() {
    setLoading(true);

    const res = await listEsicAdmin({
      pagina,
      limite,
      status: statusFiltro || undefined,
      search: search || undefined,
    });

    if (res.sucesso) {
      setPedidos(res.pedidos);
      setTotalPaginas(res.totalPaginas);
    }

    setLoading(false);
  }

  useEffect(() => {
    carregar();
  }, [pagina, limite, statusFiltro]);

  function aplicarBusca() {
    setPagina(1);
    carregar();
  }

  function abrirModal(tipo: string, pedido: EsicPedido) {
    setSelected(pedido);
    setModal(tipo);
  }

  function fecharModal() {
    setModal(null);
    setSelected(null);
    carregar();
  }

  return (
    <div className="esic-admin-container">
      <h1 className="esic-title">e-SIC</h1>
      <p className="esic-subtitle">Gerencie os pedidos de informação enviados pelo cidadão.</p>

      {/* ================================ */}
      {/* FILTROS */}
      {/* ================================ */}
      <div className="filters-row">

        <div className="filter-item">
          <label>Status</label>
          <select
            value={statusFiltro}
            onChange={(e) => {
              setStatusFiltro(e.target.value);
              setPagina(1);
            }}
            className="filter-select"
          >
            <option value="">Todos</option>
            <option value="RECEBIDO">Recebido</option>
            <option value="EM_ANALISE">Em Análise</option>
            <option value="RESPONDIDO">Respondido</option>
            <option value="RECURSO_1">Recurso 1</option>
            <option value="RECURSO_2">Recurso 2</option>
            <option value="ENCERRADO">Encerrado</option>
          </select>
        </div>

        <div className="filter-item">
          <label>Buscar</label>
          <div className="filter-input-wrapper">
            <span className="icon">🔍</span>
            <Input
              placeholder="Protocolo, assunto, nome..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <button className="btn-filter" onClick={aplicarBusca}>Buscar</button>

        <button className="btn-clear" onClick={() => {
          setSearch("");
          setStatusFiltro("");
          setPagina(1);
          carregar();
        }}>
          Limpar
        </button>
      </div>


      {/* ================================ */}
      {/* TABELA */}
      {/* ================================ */}
      {loading ? (
        <p>Carregando...</p>
      ) : pedidos.length > 0 ? (
        <table className="esic-table">
          <thead>
            <tr>
              <th>Protocolo</th>
              <th>Assunto</th>
              <th>Solicitante</th>
              <th>Data</th>
              <th>Status</th>
              <th className="text-right">Ações</th>
            </tr>
          </thead>

          <tbody>
            {pedidos.map((p) => (
              <tr key={p.id}>
                <td>{p.protocolo}</td>
                <td>{p.assunto}</td>
                <td>{p.anonimo ? "Anônimo" : p.nome}</td>
                <td>{new Date(p.dataCriacao).toLocaleDateString()}</td>
                <td>
                  <span className={`badge badge-${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>

                <td>
                  <div className="actions">
                    <ActionsMenu
                      options={[
                        { label: "Detalhes", onClick: () => abrirModal("detalhe", p) },
                        { label: "Responder", onClick: () => abrirModal("responder", p) },
                        { label: "Prorrogar", onClick: () => abrirModal("prorrogar", p) },
                        { label: "Negar", onClick: () => abrirModal("negativa", p) },
                        { label: "Histórico", onClick: () => abrirModal("historico", p) },
                        { label: "Encerrar", onClick: () => abrirModal("encerrar", p), danger: true },
                      ]}
                    />

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty">Nenhum pedido encontrado.</p>
      )}

      {/* ================================ */}
      {/* PAGINAÇÃO */}
      {/* ================================ */}
      <Pagination
        pagina={pagina}
        totalPaginas={totalPaginas}
        limite={limite}
        onPageChange={setPagina}
        onLimitChange={(v: SetStateAction<number>) => {
          setPagina(1);
          setLimite(v);
        }}
      />


      {/* ================================ */}
      {/* MODAIS */}
      {/* ================================ */}

      <Modal open={modal === "detalhe"} onClose={fecharModal}>
        {selected && <PedidoModalDetalhe pedido={selected} close={fecharModal} />}
      </Modal>

      <Modal open={modal === "responder"} onClose={fecharModal}>
        {selected && <PedidoModalResponder pedido={selected} close={fecharModal} />}
      </Modal>

      <Modal open={modal === "prorrogar"} onClose={fecharModal}>
        {selected && <PedidoModalProrrogar pedido={selected} close={fecharModal} />}
      </Modal>

      <Modal open={modal === "negativa"} onClose={fecharModal}>
        {selected && <PedidoModalNegar pedido={selected} close={fecharModal} />}
      </Modal>

      <Modal open={modal === "encerrar"} onClose={fecharModal}>
        {selected && <PedidoModalEncerrar pedido={selected} close={fecharModal} />}
      </Modal>



      <Modal open={modal === "confirm-encerrar"} onClose={fecharModal}>
        {selected && (
          <ConfirmEncerrarModal
            onCancel={fecharModal}
            onConfirm={async () => {
              await encerrarEsicPedido(selected.id);
              fecharModal();
            }}
          />
        )}
      </Modal>

      <Modal open={modal === "historico"} onClose={fecharModal}>
        {selected && (
          <PedidoModalHistorico
            pedidoId={selected.id}
            close={fecharModal}
          />
        )}
      </Modal>


    </div>
  );
}
