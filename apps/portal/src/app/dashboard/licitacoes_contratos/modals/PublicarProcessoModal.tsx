import { useToast } from "@/src/components/ui/Toast/ToastProvider";

export function PublicarProcessoModal({ processo, onClose, onSuccess }: any) {
  const { showToast } = useToast();

  async function publicar() {
    const resp = await fetch(
      `/api/licitacoes/admin/processos/${processo.id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "PUBLICADO",
          dataPublicacaoLocal: new Date().toISOString(),
        }),
        credentials: "include",
      }
    );

    const json = await resp.json();

    if (json.sucesso) {
      showToast("Processo publicado", "success");
      onSuccess();
      onClose();
    } else {
      showToast(json.erro, "error");
    }
  }

  return (
    <div className="modal-form">
      <h2>Publicar Processo</h2>
      <p>Deseja publicar esta licitação?</p>

      <div className="modal-actions">
        <button onClick={onClose}>Cancelar</button>
        <button className="btn-primary" onClick={publicar}>
          Publicar
        </button>
      </div>
    </div>
  );
}
