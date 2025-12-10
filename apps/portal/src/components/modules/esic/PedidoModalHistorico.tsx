"use client";

import { useEffect, useState } from "react";
import { getEsicHistorico } from "@/src/services/esic";
import "@/src/styles/esic-chat.css"; 

interface Props {
  pedidoId: string;
  close: () => void;
}

export default function PedidoModalHistorico({ pedidoId, close }: Props) {
  const [historico, setHistorico] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await getEsicHistorico(pedidoId);
      if (res?.sucesso && Array.isArray(res.historico)) {
        setHistorico(res.historico);
      } else {
        setHistorico([]);
      }
      setLoading(false);
    }
    load();
  }, [pedidoId]);

  if (loading) return <p>Carregando histórico...</p>;

  return (
    <>
      <h2>Histórico do Pedido</h2>

      <div className="chat-wrapper">
        {historico.map((h, idx) => {

          const isAdmin =
            h.tipo === "ADMIN" ||
            h.tipo === "RESPOSTA_FINAL" ||
            h.tipo === "PRORROGACAO" ||
            h.tipo === "NEGACAO";

          const classe = isAdmin ? "msg-admin" : "msg-publico";

          const titulo =
            h.tipo === "PUBLICO" ? "Mensagem do cidadão" :
            h.tipo === "ADMIN" ? "Mensagem interna" :
            h.tipo === "RESPOSTA_FINAL" ? "Resposta Final" :
            h.tipo === "PRORROGACAO" ? "Prorrogação de prazo" :
            h.tipo === "NEGACAO" ? "Negativa fundamentada" :
            h.tipo === "RECEBIDO" ? "Pedido recebido" :
            h.tipo === "ENCERRAMENTO" && "Pedido encerrado"
            h.tipo;

          return (
            <div key={idx} className={`msg-row ${classe}`}>
              <div className="msg-bubble">
                <div className="msg-author">{titulo}</div>

                {h.texto && <div className="msg-text">{h.texto}</div>}

                {h.justificativa && (
                  <div className="msg-legal"><b>Justificativa:</b> {h.justificativa}</div>
                )}

                {h.baseLegal && (
                  <div className="msg-legal"><b>Base legal:</b> {h.baseLegal}</div>
                )}

                <div className="msg-date">
                  {new Date(h.dataCriacao).toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={close}>Fechar</button>
      </div>
    </>
  );
}
