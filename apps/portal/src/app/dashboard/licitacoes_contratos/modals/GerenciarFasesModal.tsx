import { useToast } from "@/src/components/ui/Toast/ToastProvider";

export function GerenciarFasesModal({ processo, onClose, onSuccess }: any) {
  const { showToast } = useToast();

  const faseAtiva = processo.fases.find((f: any) => f.ativa);

  async function mudarFase(novaFase: string) {
    const resp = await fetch(
      `/api/licitacoes/admin/processos/${processo.id}/fases/${novaFase}`,
      { method: "POST", credentials: "include" }
    );

    const json = await resp.json();
    if (json.sucesso) {
      showToast("Fase alterada", "success");
      onSuccess();
      onClose();
    } else {
      showToast(json.erro, "error");
    }
  }

  return (
    <div className="modal-form">
      <h2>Fases do Processo</h2>

      <p>Fase atual: <strong>{faseAtiva?.tipo ?? "Nenhuma"}</strong></p>

      {["EDITAL", "HABILITACAO", "JULGAMENTO", "HOMOLOGACAO"].map((fase) => (
        <button
          key={fase}
          disabled={faseAtiva?.tipo === fase}
          onClick={() => mudarFase(fase)}
        >
          Abrir {fase}
        </button>
      ))}

      <button onClick={onClose}>Fechar</button>
    </div>
  );
}
