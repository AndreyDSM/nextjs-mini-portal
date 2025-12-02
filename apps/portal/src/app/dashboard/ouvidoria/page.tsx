"use client";

import "./style.css";
import { useEffect, useState } from "react";
import { ManifestacaoRespostaModal } from "./modals/ResponderModal";
import { ProrrogarPrazoModal } from "./modals/ProrrogarModal";
import { VerRespostasModal } from "./modals/VerRespostasModal";

import type { Manifestacao } from "./types";

export default function OuvidoriaAdminPage() {
  const [manifestacoes, setManifestacoes] = useState<Manifestacao[]>([]);
  const [statusFiltro, setStatusFiltro] = useState("");
  const [protocoloFiltro, setProtocoloFiltro] = useState("");

  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(10);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [totalRegistros, setTotalRegistros] = useState(0);

  const [modalResponder, setModalResponder] = useState<string | null>(null);
  const [modalProrrogar, setModalProrrogar] = useState<string | null>(null);
  const [modalVerRespostas, setModalVerRespostas] = useState<string | null>(null);

  const [buscandoProtocolo, setBuscandoProtocolo] = useState(false);

  async function carregarLista() {
    // Se estamos buscando protocolo, NÃO carregar lista paginada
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
  

  async function filtrarPorProtocolo() {
    const protocolo = protocoloFiltro.trim();
  
    if (!protocolo) {
      setBuscandoProtocolo(false);
      carregarLista(); // volta para paginação
      return;
    }
  
    setBuscandoProtocolo(true);
  
    const resp = await fetch(
      `/api/ouvidoria/public/protocolo/${protocolo}`,
      {
        headers: {
          "x-cliente-id": localStorage.getItem("clienteId") ?? "",
        },
      }
    );
  
    const json = await resp.json();
  
    if (json.sucesso) {
      setManifestacoes([json.manifestacao]);
      setTotalPaginas(1);
      setTotalRegistros(1);
    } else {
      setManifestacoes([]);
      setTotalPaginas(1);
      setTotalRegistros(0);
    }
  }
  

  useEffect(() => {
    // Se estamos buscando por protocolo → não paginar
    if (buscandoProtocolo) return;
  
    carregarLista();
  }, [statusFiltro, pagina, limite, buscandoProtocolo]);

  
  return (
    <div className="ouvidoria-admin-container">

      <h1 className="title">Ouvidoria</h1>
      <p className="subtitle">Gerencie as manifestações enviadas pelos cidadãos.</p>

      {/* FILTROS */}
      <div className="filters-row">
        <div className="filter-item">
          <label>Status</label>
          <select
            value={statusFiltro}
            onChange={(e) => {
              setStatusFiltro(e.target.value);
              setProtocoloFiltro("");
              setPagina(1);
            }}
          >
            <option value="">Todos</option>
            <option value="ABERTO">Aberto</option>
            <option value="RESPONDIDO">Respondido</option>
            <option value="ARQUIVADO">Arquivado</option>
          </select>
        </div>

        <div className="filter-item">
          <label>Protocolo</label>
          <input
            type="text"
            value={protocoloFiltro}
            onChange={(e) => {
              const v = e.target.value;
              setProtocoloFiltro(v);
            
              if (v.trim() === "") {
                setBuscandoProtocolo(false);
                setPagina(1);
                carregarLista(); // restaura listagem
              }
            }}
            
            placeholder="20250123-123456"
          />
        </div>

        <button className="btn-primary filter-btn" onClick={filtrarPorProtocolo}>
          Filtrar
        </button>
      </div>

      {/* TABELA */}
      {!buscandoProtocolo && manifestacoes.length > 0 && (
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
                  <span className={`badge badge-${m.status.toLowerCase()}`}>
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
                    onClick={() =>
                      fetch(`/api/ouvidoria/admin/${m.id}/status`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ status: "ARQUIVADO" }),
                      }).then(carregarLista)
                    }
                  >
                    Arquivar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* MODO PROTOCOLO */}
      {buscandoProtocolo && manifestacoes.length > 0 && (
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
                  <span className={`badge badge-${m.status.toLowerCase()}`}>
                    {m.status}
                  </span>
                </td>

                <td>{new Date(m.prazoResposta).toLocaleDateString("pt-BR")}</td>

                <td className="actions">
                  <button onClick={() => setModalResponder(m.id)}>Responder</button>
                  <button onClick={() => setModalProrrogar(m.id)}>Prorrogar</button>
                  <button onClick={() => setModalVerRespostas(m.id)}>Ver Respostas</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* NENHUM RESULTADO */}
      {manifestacoes.length === 0 && (
        <p className="empty">Nenhuma manifestação encontrada.</p>
      )}

      {/* PAGINAÇÃO (somente em modo lista) */}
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
            <option value={10}>10 por página</option>
            <option value={20}>20 por página</option>
            <option value={50}>50 por página</option>
          </select>
        </div>
      )}

      {/* MODAIS (agora com overlay fixo e centralizados) */}
      {modalResponder && (
        <div className="modal-overlay">
          <ManifestacaoRespostaModal
            id={modalResponder}
            onClose={() => setModalResponder(null)}
            onSuccess={carregarLista}
          />
        </div>
      )}

      {modalProrrogar && (
        <div className="modal-overlay">
          <ProrrogarPrazoModal
            id={modalProrrogar}
            onClose={() => setModalProrrogar(null)}
            onSuccess={carregarLista}
          />
        </div>
      )}

      {modalVerRespostas && (
        <div className="modal-overlay">
          <VerRespostasModal
            id={modalVerRespostas}
            onClose={() => setModalVerRespostas(null)}
          />
        </div>
      )}
    </div>
  );
}
