"use client";

import { FC } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { Modal } from "@/src/components/ui/Modal/Modal";

interface DeleteConfirmModalProps {
  open: boolean;
  pergunta: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmModal: FC<DeleteConfirmModalProps> = ({
  open,
  pergunta,
  onClose,
  onConfirm,
}) => {
  return (
    <Modal open={open} onClose={onClose} width="400px">
      <h2>Confirmação de Exclusão</h2>
      <p>
        Tem certeza que deseja excluir <strong>{pergunta}</strong>?
      </p>

      <div className="modal-actions">
        <Button 
        onClick={onClose} 
        variant="primary">
          Cancelar
        </Button>
        <Button 
        onClick={onConfirm} 
        variant="danger">
          Excluir
        </Button>
      </div>
    </Modal>
  );
};
