"use client";

import { useState } from "react";
import "@/src/styles/public-ouvidoria.css";

export default function OuvidoriaPublicPage() {
  // FORM DE ENVIO
  const [tipo, setTipo] = useState("ELOGIO");
  const [descricao, setDescricao] = useState("");
  const [criando, setCriando] = useState(false);
  const [protocoloGerado, setProtocoloGerado] = useState<string | null>(null);

  // CONSULTA
  const [consultaProtocolo, setConsultaProtocolo] = useState("");
  const [consultaResultado, setConsultaResultado] = useState<any | null>(null);
  const [prazo, setPrazo] = useState<string | null>(null);
  const [consultando, setConsultando] = useState(false);

  // ------------------------------
  // CRIAR MANIFESTAÇÃO
  // ------------------------------
  async function criarManifestacao() {
    setCriando(true);
    setProtocoloGerado(null);

    const resp = await fetch(`/api/ouvidoria/public/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo,
        descricao,
      }),
    });

    const json = await resp.json();
    setCriando(false);

    if (json.sucesso) {
      setProtocoloGerado(json.protocolo);
      setDescricao("");
    } else {
      alert(json.erro || "Erro ao enviar manifestação.");
    }
  }

  // ------------------------------
  // CONSULTAR PROTOCOLO
  // ------------------------------
  async function consultar() {
    if (!consultaProtocolo) return;
    setConsultando(true);

    const resp = await fetch(
      `/api/ouvidoria/public/protocolo/${consultaProtocolo}`
    );
    const json = await resp.json();
    setConsultando(false);

    if (json.sucesso) {
      setConsultaResultado(json.manifestacao);

      // buscar prazo
      const prazoResp = await fetch(
        `/api/ouvidoria/public/prazo/${consultaProtocolo}`
      );
      const prazoJson = await prazoResp.json();
      if (prazoJson.sucesso) {
        setPrazo(
          new Date(prazoJson.prazo).toLocaleDateString("pt-BR")
        );
      }
    } else {
      setConsultaResultado(null);
      setPrazo(null);
      alert(json.erro || "Protocolo não encontrado.");
    }
  }

  return (
    <section className="public-container">

      <h1 className="public-title">Ouvidoria</h1>
      <p className="public-subtitle">
        Registre sua manifestação ou consulte um protocolo existente.
      </p>

      <div className="ouvidoria-grid">
        {/* ======================================
            FORMULÁRIO DE CRIAÇÃO
        ====================================== */}
        <div className="card card-ouvidoria">
          <h2>Enviar Manifestação</h2>

          <label>Tipo</label>
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="ELOGIO">Elogio</option>
            <option value="SUGESTAO">Sugestão</option>
            <option value="RECLAMACAO">Reclamação</option>
            <option value="DENUNCIA">Denúncia</option>
          </select>

          <label>Descrição</label>
          <textarea
            rows={5}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva sua manifestação..."
          />

          <button
            className="btn-primary"
            disabled={criando}
            onClick={criarManifestacao}
          >
            {criando ? "Enviando..." : "Enviar Manifestação"}
          </button>

          {protocoloGerado && (
            <div className="sucesso-protocolo">
              <strong>Protocolo gerado:</strong> {protocoloGerado}
              <p>
                Guarde este número para acompanhar o andamento da sua manifestação.
              </p>
            </div>
          )}
        </div>

        {/* ======================================
            CONSULTA DE PROTOCOLO
        ====================================== */}
        <div className="card card-ouvidoria">
          <h2>Consultar Protocolo</h2>

          <label>Protocolo</label>
          <input
            type="text"
            placeholder="ex: 20250201-123456"
            value={consultaProtocolo}
            onChange={(e) => setConsultaProtocolo(e.target.value)}
          />

          <button className="btn-primary" onClick={consultar}>
            {consultando ? "Consultando..." : "Consultar"}
          </button>

          {/* RESULTADO */}
          {consultaResultado && (
            <div className="consulta-resultado">
              <h3>Dados da Manifestação</h3>

              <p><strong>Tipo:</strong> {consultaResultado.tipo}</p>
              <p><strong>Status:</strong> {consultaResultado.status}</p>
              <p><strong>Descrição:</strong> {consultaResultado.descricao}</p>
              {prazo && <p><strong>Prazo de Resposta:</strong> {prazo}</p>}

              {/* LISTA DE RESPOSTAS */}
              {consultaResultado.respostas?.length > 0 && (
                <div className="respostas-bloco">
                  <h3>Respostas</h3>
                  {consultaResultado.respostas.map((r: any) => (
                    <div key={r.id} className="resposta-item">
                      <p>
                        <strong>{r.autorNome}:</strong>{" "}
                        {new Date(r.enviadoEm).toLocaleString("pt-BR")}
                      </p>
                      <p>{r.texto}</p>

                      {r.anexoUrl && (
                        <a
                          href={r.anexoUrl}
                          target="_blank"
                          className="link-anexo"
                        >
                          Ver Anexo
                        </a>
                      )}
                      <hr />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
