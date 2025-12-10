"use client";

import React from "react";

export default function ConfirmEncerrarModal({ onConfirm, onCancel }: any) {
  return (
    <div style={{ padding: "1rem" }}>
      <h2 className="modal-title">Encerrar pedido?</h2>
      <p>Você realmente deseja encerrar este pedido? Esta ação é irreversível.</p>

      <div className="modal-actions">
        <button className="btn-cancelar" onClick={onCancel}>Cancelar</button>

        <button className="btn-salvar" onClick={onConfirm}>
          Sim, encerrar
        </button>
      </div>
    </div>
  );
}
