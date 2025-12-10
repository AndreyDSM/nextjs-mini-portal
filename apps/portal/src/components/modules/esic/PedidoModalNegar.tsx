"use client";

import { useState } from "react";
import { EsicPedido } from "@/src/types/esic";
import { negarEsicPedido } from "@/src/services/esic";

interface Props {
  pedido: EsicPedido;
  close: () => void;
}

export default function PedidoModalNegar({ pedido, close }: Props) {
  const [baseLegal, setBaseLegal] = useState("");
  const [justificativa, setJustificativa] = useState("");

  async function enviar() {
    await negarEsicPedido(pedido.id, justificativa, baseLegal);
    close();
  }

  return (
    <>
      <h2>Negar Pedido</h2>

      <input
        type="text"
        placeholder="Base legal"
        value={baseLegal}
        onChange={(e) => setBaseLegal(e.target.value)}
      />

      <textarea
        rows={4}
        placeholder="Justificativa"
        value={justificativa}
        onChange={(e) => setJustificativa(e.target.value)}
      />

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={close}>Cancelar</button>
        <button className="btn-salvar" onClick={enviar}>Negar</button>
      </div>
    </>
  );
}
