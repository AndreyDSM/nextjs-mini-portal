"use client";

import { Modal } from "@/components/ui/Modal/Modal";
import { LoadingButton } from "@ui/Button";

/* ============================
 * TIPOS
 * ============================ */

type PerfilAlmoxarifado =
  | "SOLICITANTE"
  | "ALMOXARIFE"
  | "GESTOR"
  | "ADMIN"
  | "SUPERADMIN";

type StatusRequisicao =
  | "PENDENTE"
  | "APROVADA"
  | "ATENDIDA"
  | "CANCELADA";

type Props = {
  open: boolean;
  perfil: PerfilAlmoxarifado;
  status: StatusRequisicao;
  onClose: () => void;

  /** ações */
  onAprovar: () => void;
  onAtender: () => void;
  onCancelar: () => void;
};

/* ============================
 * COMPONENTE
 * ============================ */

export default function RequisicaoAtendimentoModal({
  open,
  perfil,
  status,
  onClose,
  onAprovar,
  onAtender,
  onCancelar,
}: Props) {
  /* ============================
   * REGRAS DE VISIBILIDADE
   * ============================ */

  const podeAprovar =
    (perfil === "GESTOR" ||
      perfil === "ADMIN" ||
      perfil === "SUPERADMIN") &&
    status === "PENDENTE";

  const podeAtender =
    (perfil === "ALMOXARIFE" ||
      perfil === "GESTOR" ||
      perfil === "ADMIN" ||
      perfil === "SUPERADMIN") &&
    status === "APROVADA";

  const podeCancelar =
    (perfil === "SOLICITANTE" && status === "PENDENTE") || (perfil == "GESTOR" && status === "PENDENTE") || (perfil === "ADMIN" && status === "PENDENTE") ;

  /* ============================
   * RENDER
   * ============================ */

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          Selecione a ação desejada para esta requisição.
        </p>

        <div className="flex flex-col gap-2">
          {podeAprovar && (
            <LoadingButton className="btn-primary" onClick={onAprovar}>
              Aprovar
            </LoadingButton>
          )}

          {podeAtender && (
            <LoadingButton onClick={onAtender}>
              Atender
            </LoadingButton>
          )}

          {podeCancelar && (
            <LoadingButton  onClick={onCancelar}>
              Cancelar
            </LoadingButton>
          )}

          {!podeAprovar && !podeAtender && !podeCancelar && (
            <p className="text-xs text-slate-500 text-center">
              Nenhuma ação disponível para seu perfil neste status.
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
