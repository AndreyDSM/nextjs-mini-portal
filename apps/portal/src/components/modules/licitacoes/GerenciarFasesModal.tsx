"use client";

import { useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Button } from "@/src/components/ui/Button/Button";

type FaseTipo =
  | "EDITAL"
  | "HABILITACAO"
  | "JULGAMENTO"
  | "HOMOLOGACAO";

const FASES: { tipo: FaseTipo; label: string }[] = [
  { tipo: "EDITAL", label: "Edital" },
  { tipo: "HABILITACAO", label: "Habilitação" },
  { tipo: "JULGAMENTO", label: "Julgamento" },
  { tipo: "HOMOLOGACAO", label: "Homologação" },
];

export function GerenciarFasesModal({
  processo,
  onClose,
  onSuccess,
}: {
  processo: any;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState<FaseTipo | null>(null);

  const fases = processo.fases || [];
  const faseAtiva = fases.find((f: any) => f.ativa);
  const existeFaseAtiva = !!faseAtiva;
  const processoPublicado = processo.status === "PUBLICADO";

  function getFase(tipo: FaseTipo) {
    return fases.find((f: any) => f.tipo === tipo);
  }

  async function abrirFase(tipo: FaseTipo) {
    setLoading(tipo);

    const res = await fetch(
      `/api/licitacoes/admin/processos/${processo.id}/fases`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo }),
      }
    );

    const json = await res.json();

    if (json.sucesso) {
      showToast("Fase aberta com sucesso", "success");
      onSuccess();
      onClose();
    } else {
      showToast(json.erro, "error");
    }

    setLoading(null);
  }

  async function encerrarFase(tipo: FaseTipo) {
    setLoading(tipo);

    const res = await fetch(
      `/api/licitacoes/admin/processos/${processo.id}/fases/${tipo}/encerrar`,
      {
        method: "PATCH",
        credentials: "include",
      }
    );

    const json = await res.json();

    if (json.sucesso) {
      showToast("Fase encerrada", "success");
      onSuccess();
      onClose();
    } else {
      showToast(json.erro, "error");
    }

    setLoading(null);
  }

  async function reabrirFase(tipo: FaseTipo) {
    setLoading(tipo);

    const res = await fetch(
      `/api/licitacoes/admin/processos/${processo.id}/fases/${tipo}/reabrir`,
      {
        method: "PATCH",
        credentials: "include",
      }
    );

    const json = await res.json();

    if (json.sucesso) {
      showToast("Fase reaberta", "success");
      onSuccess();
      onClose();
    } else {
      showToast(json.erro, "error");
    }

    setLoading(null);
  }

  return (
    <div className="w-full max-w-lg">
      <h2 className="text-lg font-semibold mb-4">
        Gerenciar fases do processo
      </h2>

      <p className="text-sm mb-4">
        <strong>Fase atual:</strong>{" "}
        {faseAtiva ? faseAtiva.tipo : "Nenhuma"}
      </p>

      <div className="flex flex-col gap-3">
        {FASES.map((fase) => {
          const faseDb = getFase(fase.tipo);
          const existe = !!faseDb;
          const ativa = faseDb?.ativa;

          return (
            <div
              key={fase.tipo}
              className="flex items-center justify-between gap-2"
            >
              <span className="font-medium text-sm">{fase.label}</span>

              {/* FASE ATIVA */}
              {ativa && (
                <Button
                  className="btn-danger"
                  disabled={processoPublicado || loading === fase.tipo}
                  onClick={() => encerrarFase(fase.tipo)}
                >
                  Encerrar
                </Button>
              )}

              {/* ABRIR */}
              {!existe && !existeFaseAtiva && !processoPublicado && (
                <Button
                  disabled={loading === fase.tipo}
                  onClick={() => abrirFase(fase.tipo)}
                >
                  Abrir
                </Button>
              )}

              {/* REABRIR */}
              {existe && !ativa && !existeFaseAtiva && !processoPublicado && (
                <Button
                  className="btn-secondary"
                  disabled={loading === fase.tipo}
                  onClick={() => reabrirFase(fase.tipo)}
                >
                  Reabrir
                </Button>
              )}

              {/* BLOQUEIOS */}
              {processoPublicado && (
                <span className="text-xs text-slate-500">
                  Processo publicado
                </span>
              )}

              {existeFaseAtiva && !ativa && (
                <span className="text-xs text-slate-500">
                  Encerre a fase atual
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-end">
        <Button className="btn-secondary" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  );
}
