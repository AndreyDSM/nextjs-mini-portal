"use client";

import { useState } from "react";
import { Modal } from "@/src/components/ui/Modal/Modal";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Select } from "@/src/components/ui/Input/select";
import type { GestorForm } from "@/src/types/organizacional";


interface GestoresOrgaoModalProps {
  orgaoId: string;
  orgaoNome: string;

  gestoresDisponiveis: GestorForm[];
  gestoresVinculados: GestorForm[];

  onVincular: (orgaoId: string, gestorId: string) => Promise<any>;
  onDesvincular: (orgaoId: string, gestorId: string) => Promise<any>;

  onCreateGestor: () => void;
  onReload: () => void;
  onClose: () => void;
}

export function GestoresOrgaoModal({
  orgaoId,
  orgaoNome,
  gestoresDisponiveis,
  gestoresVinculados,
  onVincular,
  onDesvincular,
  onCreateGestor,
  onReload,
  onClose,
}: GestoresOrgaoModalProps) {
  const { showToast } = useToast();

  const [selectedGestorId, setSelectedGestorId] = useState<string>("");
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  async function handleVincular() {
    if (!selectedGestorId) {
      setError("Selecione um gestor");
      return;
    }

    try {
      setLoading(true);

      const res = await onVincular(orgaoId, selectedGestorId);

      if (!res?.sucesso) {
        showToast(res?.mensagem || "Erro ao vincular gestor", "error");
        return;
      }

      showToast("Gestor vinculado com sucesso", "success");
      setSelectedGestorId("");
      onReload();
    } catch (error) {
      console.error(error);
      showToast("Erro inesperado ao vincular gestor", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open onClose={onClose} width="800px">
      <h2 className="text-lg font-semibold mb-4">
        Vincular Gestor ao Órgão
      </h2>

      <div className="mb-4 text-sm">
        <strong>Órgão:</strong> {orgaoNome}
      </div>

      <h3 className="text-sm font-semibold mb-2">
        Gestores vinculados
      </h3>

      {gestoresVinculados.length === 0 ? (
        <p className="text-sm text-gray-500 mb-4">
          Nenhum gestor vinculado a este órgão.
        </p>
      ) : (
        <ul className="mb-6 space-y-2">
          {gestoresVinculados.map((gestor) => (
            <li
              key={gestor.id}
              className="flex justify-between items-center border rounded-md px-3 py-2 text-sm"
            >
              <div>
                <strong>{gestor.nome}</strong>
                {gestor.cargo && (
                  <div className="text-xs text-gray-500">
                    {gestor.cargo}
                  </div>
                )}
              </div>

              <button
                className="btn-danger btn-sm"
                onClick={async () => {
                  const res = await onDesvincular(orgaoId, gestor.id!);

                  if (res?.sucesso) {
                    showToast("Gestor desvinculado com sucesso", "success");
                    onReload();
                  } else {
                    showToast("Erro ao desvincular gestor", "error");
                  }
                }}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}

      <Select
        label="Selecionar gestor"
        value={selectedGestorId}
        error={error}
        options={gestoresDisponiveis.map((gestor) => ({
          value: gestor.id!,
          label: `${gestor.nome}${gestor.cargo ? ` — ${gestor.cargo}` : ""}`,
        }))}
        onChange={(event) => {
          setSelectedGestorId(event.target.value);
          setError(undefined);
        }}
      />

      <div className="modal-actions mt-6 flex flex-wrap gap-2 justify-end">
        <button
          className="btn-secondary"
          onClick={onCreateGestor}
        >
          Novo Gestor
        </button>

        <button
          className="btn-primary"
          disabled={loading}
          onClick={handleVincular}
        >
          Vincular
        </button>

        <button className="btn-cancel" onClick={onClose}>
          Fechar
        </button>
      </div>
    </Modal>
  );
}
