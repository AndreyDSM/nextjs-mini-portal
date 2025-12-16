"use client";

import React from "react";
import "./Modal.css";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
}

export function Modal({ open, onClose, children, width = "900px" }: ModalProps) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        style={{ width, maxWidth: "90%", maxHeight: "90vh" }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Fechar modal"
        >
          ✕
        </button>

        {/* CONTEÚDO COM ROLAGEM */}
        <div className="modal-content">{children}</div>
      </div>
    </div>
  );
}
