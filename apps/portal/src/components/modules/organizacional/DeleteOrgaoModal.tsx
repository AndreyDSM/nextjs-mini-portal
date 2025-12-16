// src/components/modules/organizacional/DeleteOrgaoModal.tsx
"use client";

import { FC } from "react";
import { Modal } from "@/src/components/ui/Modal/Modal";

interface DeleteOrgaoModalProps {
  open: boolean;
  nome: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteOrgaoModal: FC<DeleteOrgaoModalProps> = ({
  open,
  nome,
  onClose,
  onConfirm,
}) => {
  return (
    <Modal open={open} onClose={onClose} width="420px">
      <h2>Excluir Órgão</h2>

      <p>
        Deseja realmente excluir o órgão <strong>{nome}</strong> e todos os seus
        dados relacionados?
      </p>

      <div className="modal-actions">
        <button onClick={onClose} className="btn btn-secondary">
          Cancelar
        </button>
        <button onClick={onConfirm} className="btn btn-danger">
          Excluir Órgão
        </button>
      </div>
    </Modal>
  );
};
