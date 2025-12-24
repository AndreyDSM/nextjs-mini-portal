"use client";

import { useEffect, useMemo, useState } from "react";
import { Modal } from "@/src/components/ui/Modal/Modal";
import { Button } from "@/src/components/ui/Button/Button";
import {
  listVinculosServidorAdmin,
  encerrarVinculoAdmin,
} from "@/src/services/servidoresRemuneracao";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import NovoVinculoForm from "./NovoVinculoForm";
import type { VinculoDTO } from "@/src/types/servidoresRemuneracao";

import { Table, type TableColumn } from "@/src/components/ui/Table";
import ConfirmDialog from "@/src/components/ui/Modal/ConfirmDialog";

interface Props {
  open: boolean;
  servidorId: string;
  onClose: () => void;
}

export default function VinculosServidorModal({
  open,
  servidorId,
  onClose,
}: Props) {
  const { showToast } = useToast();

  const [vinculos, setVinculos] = useState<VinculoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [openNovoVinculo, setOpenNovoVinculo] = useState(false);

  // ✅ modal de confirmar encerramento
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedVinculo, setSelectedVinculo] = useState<VinculoDTO | null>(null);
  const [loadingEncerrar, setLoadingEncerrar] = useState(false);

  async function loadVinculos() {
    setLoading(true);
    try {
      const res = await listVinculosServidorAdmin(servidorId);

      if (!res?.sucesso) throw new Error("Erro ao buscar vínculos");

      setVinculos(res.data || []);
    } catch (err) {
      console.error(err);
      showToast("Erro ao carregar vínculos", "error");
    } finally {
      setLoading(false);
    }
  }

  function askEncerrar(v: VinculoDTO) {
    setSelectedVinculo(v);
    setOpenConfirm(true);
  }

  async function confirmEncerrar() {
    if (!selectedVinculo) return;

    setLoadingEncerrar(true);
    try {
      const res = await encerrarVinculoAdmin(selectedVinculo.id);

      if (!res?.sucesso) throw new Error("Erro ao encerrar vínculo");

      showToast("Vínculo encerrado", "success");
      setOpenConfirm(false);
      setSelectedVinculo(null);

      await loadVinculos();
    } catch (err) {
      console.error(err);
      showToast("Erro ao encerrar vínculo", "error");
    } finally {
      setLoadingEncerrar(false);
    }
  }

  useEffect(() => {
    if (open) loadVinculos();
  }, [open]);

  const columns: TableColumn<VinculoDTO>[] = useMemo(
    () => [
      { header: "Órgão", render: (v) => v.orgao?.nome ?? "-" },
      { header: "Cargo", render: (v) => v.cargo?.nome ?? "-" },
      { header: "Tipo", render: (v) => v.tipoVinculo ?? "-" },
      {
        header: "Início",
        render: (v) =>
          v.inicio ? new Date(v.inicio).toLocaleDateString("pt-BR") : "-",
      },
      {
        header: "Status",
        className: "br-text-center",
        render: (v) => (
          <span
            className={`br-badge ${
              v.ativo ? "br-badge--green" : "br-badge--red"
            }`}
          >
            {v.ativo ? "Ativo" : "Encerrado"}
          </span>
        ),
      },
      {
        header: "Ações",
        className: "br-text-right",
        render: (v) => (
          <div className="br-actions">
            {v.ativo ? (
              <Button className="btn-danger" onClick={() => askEncerrar(v)}>
                Encerrar
              </Button>
            ) : (
              <span className="text-slate-400 text-sm">—</span>
            )}
          </div>
        ),
      },
    ],
    []
  );

  return (
    <Modal open={open} onClose={onClose} width="900px">
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Vínculos do Servidor</h2>

        <Button className="btn-primary" onClick={() => setOpenNovoVinculo(true)}>
          Novo vínculo
        </Button>
      </div>

      <Table
        columns={columns}
        data={vinculos}
        loading={loading}
        emptyMessage="Nenhum vínculo encontrado"
        rowKey={(row) => row.id}
      />

      <NovoVinculoForm
        open={openNovoVinculo}
        servidorId={servidorId}
        onClose={() => setOpenNovoVinculo(false)}
        onSaved={loadVinculos}
      />

      <ConfirmDialog
        open={openConfirm}
        title="Encerrar vínculo"
        description={`Tem certeza que deseja encerrar o vínculo${
          selectedVinculo?.cargo?.nome ? ` (${selectedVinculo.cargo.nome})` : ""
        }? Essa ação marcará o vínculo como encerrado.`}
        confirmText="Encerrar"
        cancelText="Cancelar"
        variant="danger"
        loading={loadingEncerrar}
        onClose={() => {
          if (loadingEncerrar) return;
          setOpenConfirm(false);
          setSelectedVinculo(null);
        }}
        onConfirm={confirmEncerrar}
      />
    </Modal>
  );
}
