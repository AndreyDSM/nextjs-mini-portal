"use client";

import { Button } from "@/src/components/ui/Button/Button";

export function ExcluirItemModal({
  item,
  onConfirm,
  onClose,
  loading,
}: {
  item: any;
  onConfirm: () => void;
  onClose: () => void;
  loading?: boolean;
}) {
  return (
    <div className="w-full max-w-md">
      <h2 className="text-lg font-semibold text-red-600 mb-3">
        Confirmar exclusão
      </h2>

      <p className="text-sm text-slate-600 mb-4">
        Deseja realmente excluir o item:
        <br />
        <strong>{item.descricao}</strong>?
      </p>

      <div className="flex justify-end gap-2">
        <Button className="btn-secondary" onClick={onClose}>
          Cancelar
        </Button>

        <Button
          className="btn-danger"
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? "Excluindo..." : "Excluir"}
        </Button>
      </div>
    </div>
  );
}
