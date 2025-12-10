"use client";

import "./style.css";
import { useEffect, useState } from "react";
import { Modal } from "@/src/components/ui/Modal";
import { ManifestacaoRespostaModal } from "./modals/ResponderModal";
import { ProrrogarPrazoModal } from "./modals/ProrrogarModal";
import { VerRespostasModal } from "./modals/VerRespostasModal";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";

import type { Manifestacao } from "./types";

export default function OuvidoriaAdminPage() {
  const [manifestacoes, setManifestacoes] = useState<Manifestacao[]>([]);
  const { showToast } = useToast();


  // 🔹 FILTROS
  const [tipoFiltro, setTipoFiltro] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("");
  const [protocoloFiltro, setProtocoloFiltro] = useState("");
  const [dataInicioFiltro, setDataInicioFiltro] = useState("");
  const [dataFimFiltro, setDataFimFiltro] = useState("");

  // 🔹 paginação
  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(10);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [totalRegistros, setTotalRegistros] = useState(0);

  // 🔹 Modais
  const [modalResponder, setModalResponder] = useState<string | null>(null);
  const [modalProrrogar, setModalProrrogar] = useState<string | null>(null);
  const [modalVerRespostas, setModalVerRespostas] = useState<string | null>(null);

  // 🔹 Controle de busca por protocolo
  const [buscandoProtocolo, setBuscandoProtocolo] = useState(false);

  // -----------------------------
  // 🔹 Listagem padrão (GET)
  // -----------------------------
  async function carregarLista() {
    if (buscandoProtocolo) return;

    const url =
      `/api/ouvidoria/admin/list?pagina=${pagina}&limite=${limite}` +
      (statusFiltro ? `&status=${statusFiltro}` : "");

    const resp = await fetch(url);
    const json = await resp.json();

    if (json.sucesso) {
      setManifestacoes(json.manifestacoes);
      setTotalPaginas(json.totalPaginas);
      setTotalRegistros(json.total);
    }
  }

  // -----------------------------
  // 🔹 Filtro avançado
  // -----------------------------
  async function filtrarAvancado() {
    setBuscandoProtocolo(false);
    setPagina(1);

    const body = {
      tipo: tipoFiltro || undefined,
      status: statusFiltro || undefined,
      protocolo: protocoloFiltro || undefined,
      dataInicio: dataInicioFiltro || undefined,
      dataFim: dataFimFiltro || undefined,
      pagina,
      limite,
    };

    const resp = await fetch("/api/ouvidoria/admin/list-avancado", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const json = await resp.json();

    if (json.sucesso) {
      setManifestacoes(json.manifestacoes);
      setTotalPaginas(json.totalPaginas);
      setTotalRegistros(json.total);
    }
  }

  // -----------------------------
  // 🔹 Atualiza ao mudar filtros/página
  // -----------------------------
  useEffect(() => {
    if (buscandoProtocolo) return;
    carregarLista();
  }, [statusFiltro, pagina, limite]);

  async function arquivarManifestacao(id: string) {
    try {
      const resp = await fetch(`/api/ouvidoria/admin/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "ARQUIVADO" }),
      });
  
      const json = await resp.json().catch(() => null);
  
      if (!resp.ok || !json?.sucesso) {
        showToast("Erro ao arquivar manifestação.", "error");
        return;
      }
  
      showToast("Manifestação arquivada com sucesso!", "success");
  
      carregarLista();
    } catch (error) {
      console.error(error);
      showToast("Falha na comunicação com o servidor.", "error");
    }
  }
  

  return (
    <div className="ouvidoria-admin-container">
      <h1 className="title">Ouvidoria</h1>
      <p className="subtitle">Gerencie as manifestações enviadas pelos cidadãos.</p>

      {/* FILTROS */}
      <div className="filters-row">

        {/* Linha 1 */}
        <div className="filter-item">
          <label>Tipo</label>
          <select value={tipoFiltro} onChange={e => setTipoFiltro(e.target.value)}>
            <option value="">Todos</option>
            <option value="DENUNCIA">Denúncia</option>
            <option value="RECLAMACAO">Reclamação</option>
            <option value="SUGESTAO">Sugestão</option>
            <option value="ELOGIO">Elogio</option>
          </select>
        </div>

        <div className="filter-item">
          <label>Status</label>
          <select
            value={statusFiltro}
            onChange={(e) => {
              setStatusFiltro(e.target.value);
              setPagina(1);
            }}
          >
            <option value="">Todos</option>
            <option value="ABERTO">Aberto</option>
            <option value="RESPONDIDO">Respondido</option>
            <option value="ARQUIVADO">Arquivado</option>
          </select>
        </div>

        {/* Linha 2 */}
        <div className="row-second">
          <div className="filter-item">
            <label>Protocolo</label>
            <input
              type="text"
              value={protocoloFiltro}
              onChange={(e) => setProtocoloFiltro(e.target.value)}
              placeholder="20250123-123456"
            />
          </div>

          <div className="filter-item">
            <label>Data Início</label>
            <input
              type="date"
              value={dataInicioFiltro}
              onChange={(e) => setDataInicioFiltro(e.target.value)}
            />
          </div>

          <div className="filter-item">
            <label>Data Fim</label>
            <input
              type="date"
              value={dataFimFiltro}
              onChange={(e) => setDataFimFiltro(e.target.value)}
            />
          </div>

          <button className="btn-primary filter-btn" onClick={filtrarAvancado}>
            Buscar Avançado
          </button>
        </div>

      </div>

      {/* TABELA */}
      {manifestacoes.length > 0 && (
        <table className="ouvidoria-table">
          <thead>
            <tr>
              <th>Protocolo</th>
              <th>Tipo</th>
              <th>Status</th>
              <th>Prazo</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {manifestacoes.map((m) => (
              <tr key={m.id}>
                <td>{m.protocolo}</td>
                <td>{m.tipo}</td>
                <td>
                    <span className={`badge badge-${m.status.toLowerCase().replace(" ", "_")}`}>
                    {m.status}
                  </span>
                </td>
                <td>{new Date(m.prazoResposta).toLocaleDateString("pt-BR")}</td>
                <td className="actions">
                  <button onClick={() => setModalResponder(m.id)}>Responder</button>
                  <button onClick={() => setModalProrrogar(m.id)}>Prorrogar</button>
                  <button onClick={() => setModalVerRespostas(m.id)}>Ver Respostas</button>

                  <button
                    className="btn-danger"
                    onClick={() => arquivarManifestacao(m.id)}
                  >
                    Arquivar
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {manifestacoes.length === 0 && (
        <p className="empty">Nenhuma manifestação encontrada.</p>
      )}

      {/* PAGINAÇÃO */}
      {!buscandoProtocolo && totalPaginas > 1 && (
        <div className="pagination">
          <button disabled={pagina <= 1} onClick={() => setPagina(pagina - 1)}>
            ◀ Anterior
          </button>

          <span>{pagina} / {totalPaginas}</span>

          <button disabled={pagina >= totalPaginas} onClick={() => setPagina(pagina + 1)}>
            Próxima ▶
          </button>

          <select
            className="limit-select"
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

      {/* MODAIS (agora usando Modal global) */}
      {modalResponder && (
          <Modal open={!!modalResponder} onClose={() => setModalResponder(null)}>
          <ManifestacaoRespostaModal
            id={modalResponder}
            onClose={() => setModalResponder(null)}
            onSuccess={carregarLista}
          />
        </Modal>
    
      )}

      {modalProrrogar && (
          <Modal open={!!modalProrrogar} onClose={() => setModalResponder(null)}>
          <ProrrogarPrazoModal
            id={modalProrrogar}
            onClose={() => setModalProrrogar(null)}
            onSuccess={carregarLista}
          />
        </Modal>
      )}

      {modalVerRespostas && (
          <Modal open={!!modalVerRespostas} onClose={() => setModalResponder(null)}>
          <VerRespostasModal
            id={modalVerRespostas}
            onClose={() => setModalVerRespostas(null)}
          />
        </Modal>
      )}
    </div>
  );
}
