"use client";

import { Button } from "@/src/components/ui/Button/Button";

export function ExcluirLoteModal({
  lote,
  onConfirm,
  onClose,
  loading,
}: {
  lote: any;
  onConfirm: () => void;
  onClose: () => void;
  loading?: boolean;
}) {
  return (
    <div className="w-full max-w-md">
      <h2 className="text-lg font-semibold mb-3 text-red-600">
        Confirmar exclusão
      </h2>

      <p className="text-sm text-slate-600 mb-4">
        Tem certeza que deseja excluir o{" "}
        <strong>Lote {lote.numero}</strong>?
        <br />
        Esta ação não poderá ser desfeita.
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
          {loading ? "Excluindo..." : "Excluir Lote"}
        </Button>
      </div>
    </div>
  );
}
