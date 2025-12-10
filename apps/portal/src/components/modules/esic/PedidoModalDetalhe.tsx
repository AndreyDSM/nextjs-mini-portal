import { EsicPedido } from "@/src/types/esic";

interface Props {
  pedido: EsicPedido;
  close: () => void;
}

export default function PedidoModalDetalhe({ pedido, close }: Props) {
  return (
    <>
      <h2>Detalhes do Pedido</h2>

      <p><strong>Protocolo:</strong> {pedido.protocolo}</p>
      <p><strong>Assunto:</strong> {pedido.assunto}</p>
      <p><strong>Solicitante:</strong> {pedido.anonimo ? "Anônimo" : pedido.nome}</p>
      <p><strong>Email:</strong> {pedido.email}</p>
      <p><strong>Telefone:</strong> {pedido.telefone}</p>
      <p><strong>Descrição:</strong> {pedido.descricao}</p>

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={close}>Fechar</button>
      </div>
    </>
  );
}
