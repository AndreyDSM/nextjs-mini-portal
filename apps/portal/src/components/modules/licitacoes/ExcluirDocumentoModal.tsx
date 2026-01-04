import { Button } from "@/src/components/ui/Button/Button";

export function ExcluirDocumentoModal({
  documento,
  loading,
  onClose,
  onConfirm,
}: {
  documento: any;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="w-full max-w-sm">
      <h2 className="text-lg font-semibold mb-3">Excluir documento</h2>

      <p className="text-sm text-slate-600 mb-4">
        Deseja realmente excluir o documento{" "}
        <strong>{documento.descricao}</strong>?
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
