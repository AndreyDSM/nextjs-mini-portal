// src/components/modules/organizacional/DeleteEnderecoModal.tsx
"use client";

import { FC } from "react";
import { Modal } from "@/src/components/ui/Modal/Modal";

interface DeleteEnderecoModalProps {
  open: boolean;
  logradouro: string;
  numero?: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteEnderecoModal: FC<DeleteEnderecoModalProps> = ({
  open,
  logradouro,
  numero,
  onClose,
  onConfirm,
}) => {
  return (
    <Modal open={open} onClose={onClose} width="420px">
      <h2>Excluir Endereço</h2>

      <p>
        Tem certeza que deseja excluir o endereço{" "}
        <strong>
          {logradouro}
          {numero ? `, ${numero}` : ""}
        </strong>
        ?
      </p>

      <div className="modal-actions">
        <button onClick={onClose} className="btn btn-secondary">
          Cancelar
        </button>
        <button onClick={onConfirm} className="btn btn-danger">
          Excluir Endereço
        </button>
      </div>
    </Modal>
  );
};
