"use client";

interface Props {
  pergunta: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteConfirmModal({ pergunta, onConfirm, onClose }: Props) {
  return (
    <div className="delete-modal">
      <h2 className="faq-modal-title">Excluir FAQ</h2>
      <p className="delete-text">
        Tem certeza que deseja excluir a FAQ abaixo?
      </p>

      <div className="delete-box">
        <strong>{pergunta}</strong>
      </div>

      <div className="faq-modal-actions">
        <button className="faq-btn-secondary" onClick={onClose}>
          Cancelar
        </button>

        <button
          className="faq-btn-primary"
          style={{ background: "#dc2626" }}
          onClick={onConfirm}
        >
          Excluir
        </button>
      </div>
    </div>
  );
}
