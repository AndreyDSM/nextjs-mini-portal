"use client";

import { useState } from "react";
import { EsicPedido } from "@/src/types/esic";
import { prorrogarEsicPedido } from "@/src/services/esic";

interface Props {
  pedido: EsicPedido;
  close: () => void;
}

export default function PedidoModalProrrogar({ pedido, close }: Props) {
  const DIAS_PRORROGACAO = 10;
  const [justificativa, setJustificativa] = useState("");

  async function enviar() {
    if (!justificativa.trim()) {
      alert("A justificativa é obrigatória para prorrogar o prazo.");
      return;
    }

    await prorrogarEsicPedido(pedido.id, DIAS_PRORROGACAO, justificativa);
    close();
  }

  return (
    <>
      <h2>Prorrogar Prazo</h2>

      <p style={{ marginBottom: "0.8rem", color: "#475569", fontSize: "0.9rem" }}>
        Este pedido terá o prazo prorrogado por <strong>10 dias</strong>, conforme
        determina o §1º do art. 11 da Lei 12.527/2011 (LAI).
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <label className="font-medium text-sm text-gray-700">Prazo adicional</label>
        <input
          type="text"
          value={`${DIAS_PRORROGACAO} dias`}
          readOnly
          className="h-10 px-3 rounded-md border border-gray-300 bg-gray-100 text-sm w-full cursor-not-allowed"
        />
      </div>

      <div>
        <label className="font-medium text-sm text-gray-700">Justificativa *</label>
        <textarea
          rows={4}
          placeholder="Informe a justificativa da prorrogação..."
          value={justificativa}
          onChange={(e) => setJustificativa(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-2 text-sm"
        />
      </div>

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={close}>Cancelar</button>
        <button className="btn-salvar" onClick={enviar}>Confirmar</button>
      </div>
    </>
  );
}
