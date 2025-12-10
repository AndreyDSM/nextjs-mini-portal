"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  consultarPedidoPublic,
  enviarMensagemPublic,
  historicoPedidoPublic,
} from "@/src/services/esicPublic";

import "../../public-esic.css";
import { Textarea } from "@/src/components/ui/Textarea/textarea";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";

import EsicNotFound from "@/src/components/modules/esic/EsicNotFound";

export default function ConsultarPedidoPage() {
  const { showToast } = useToast();

  const params = useParams();
  const protocolo = params?.protocolo as string;

  const [pedido, setPedido] = useState<any>(null);
  const [historico, setHistorico] = useState<any[]>([]);
  const [novaMensagem, setNovaMensagem] = useState("");
  const [notFound, setNotFound] = useState(false);

  /* =====================================================
     ► Carregar pedido + histórico
  ===================================================== */
  async function carregar() {
    if (!protocolo) return;

    const res = await consultarPedidoPublic(protocolo);

    if (!res?.sucesso) {
      setNotFound(true);
      return;
    }

    setPedido(res.pedido);

    const hist = await historicoPedidoPublic(res.pedido.id);
    setHistorico(hist?.historico ?? []);
  }

  useEffect(() => {
    carregar();
  }, []);

  /* =====================================================
     ► Enviar mensagem
  ===================================================== */
  async function enviarMensagem() {
    if (!novaMensagem.trim()) {
      showToast("O campo de mensagem é obrigatório.", "error");
      return;
    }

    const res = await enviarMensagemPublic(pedido.id, novaMensagem);

    if (!res?.sucesso) {
      showToast("Erro ao enviar mensagem.", "error");
      return;
    }

    showToast("Mensagem enviada com sucesso!", "success");

    setNovaMensagem("");
    carregar();
  }

  /* =====================================================
     ► Autor da mensagem
  ===================================================== */
  function getAutor(tipo: string) {
    switch (tipo) {
      case "PUBLICO":
        return "Você";
      case "ADMIN":
        return "Órgão Público";
      case "RESPOSTA_FINAL":
        return "Resposta Final";
      case "PRORROGACAO":
        return "Prorrogação de Prazo";
      case "NEGACAO":
        return "Negativa Fundamentada";
      case "ENCERRADO":
        return "Encerrado";
      case "RECEBIDO":
        return "Sistema";
      default:
        return "Órgão Público";
    }
  }

  function getClasse(tipo: string) {
    if (tipo === "PUBLICO") return "msg-publico";
    return "msg-admin";
  }

  /* =====================================================
     ► Not found
  ===================================================== */
  if (notFound) {
    return <EsicNotFound protocolo={protocolo} />;
  }

  if (!pedido) return <p>Carregando...</p>;

  /* =====================================================
     ► Interface final
  ===================================================== */
  return (
    <div className="esic-public-container">
      <h1>Acompanhamento do Pedido</h1>

      <div className="protocolo-box">{protocolo}</div>

      <div className="status-box">{pedido.status}</div>

      <h2>Histórico</h2>

      <div className="chat-wrapper">
        {(historico ?? []).map((m, i) => (
          <div key={i} className={`msg-row ${getClasse(m.tipo)}`}>
            <div className="msg-bubble">
              <div className="msg-author">{getAutor(m.tipo)}</div>
              <div className="msg-text">{m.texto}</div>

              {/* Negativas têm base legal */}
              {m.baseLegal && (
                <div className="msg-legal">
                  Base Legal: <strong>{m.baseLegal}</strong>
                </div>
              )}

              <div className="msg-date">
                {new Date(m.data).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Envio de mensagem */}
      {pedido.status !== "ENCERRADO" && (
        <>
          <h3>Enviar nova mensagem</h3>

          <Textarea
            label="Dúvida ou resposta *"
            rows={4}
            placeholder="Digite aqui sua dúvida ou resposta..."
            value={novaMensagem}
            onChange={(e) => setNovaMensagem(e.target.value)}
          />

          <button className="btn-primary" onClick={enviarMensagem}>
            Enviar
          </button>
        </>
      )}
    </div>
  );
}
