"use client";

import { Manifestacao } from "../types";

export default function ModalDetalhes({
  data,
  onClose,
}: {
  data: Manifestacao;
  onClose: () => void;
}) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Detalhes da Manifestação</h2>

        <p><strong>Protocolo:</strong> {data.protocolo}</p>
        <p><strong>Título:</strong> {data.titulo}</p>
        <p><strong>Descrição:</strong> {data.descricao}</p>
        <p><strong>Status:</strong> {data.status}</p>

        <button className="btn-primary" onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
}
