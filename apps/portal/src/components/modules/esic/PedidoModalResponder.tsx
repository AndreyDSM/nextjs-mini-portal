"use client";

import { useState } from "react";
import { responderEsicPedido } from "@/src/services/esic";
import { EsicPedido } from "@/src/types/esic";

interface PedidoModalResponderProps {
  pedido: EsicPedido;
  close: () => void;
}

export default function PedidoModalResponder({
  pedido,
  close,
}: PedidoModalResponderProps) {
  const [texto, setTexto] = useState("");

  async function enviar() {
    await responderEsicPedido(pedido.id, texto);
    close();
  }

  return (
    <>
      <h2>Responder Pedido {pedido.protocolo}</h2>

      <textarea
        rows={6}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={close}>
          Cancelar
        </button>
        <button className="btn-salvar" onClick={enviar}>
          Enviar Resposta
        </button>
      </div>
    </>
  );
}
