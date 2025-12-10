"use client";

import { EsicPedido } from "@/src/types/esic";
import { encerrarEsicPedido } from "@/src/services/esic";

interface Props {
  pedido: EsicPedido;
  close: () => void;
}

export default function PedidoModalEncerrar({ pedido, close }: Props) {
  async function enviar() {
    await encerrarEsicPedido(pedido.id);
    close();
  }

  return (
    <>
      <h2>Encerrar Pedido</h2>

      <p>Tem certeza que deseja encerrar o pedido {pedido.protocolo}?</p>

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={close}>Cancelar</button>
        <button className="btn-salvar" onClick={enviar}>Encerrar</button>
      </div>
    </>
  );
}
