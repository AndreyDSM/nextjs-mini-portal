"use client";

import { useEffect, useMemo, useState } from "react";
import { Table, TableColumn } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button/Button";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useToast } from "@ui/toast";

import {
  listLocaisAdmin,
  createLocalAdmin,
  updateLocalAdmin,
  deleteLocalAdmin,
} from "@/services/almoxarifado";

import LocalModal from "@/components/modules/almoxarifado/LocalModal";
import ConfirmDeleteModal from "@/components/modules/almoxarifado/ConfirmDeleteModal";

export default function LocaisPage() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [locais, setLocais] = useState<any[]>([]);

  const [openModal, setOpenModal] = useState(false);
  const [localEdit, setLocalEdit] = useState<any | null>(null);

  const [openDelete, setOpenDelete] = useState(false);
  const [localDelete, setLocalDelete] = useState<any | null>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function load() {
    setLoading(true);
    try {
      const res = await listLocaisAdmin({ page, limit });
      setLocais(res.data || []);
      setTotalPages(res.pagination?.totalPages || 1);
    } catch {
      showToast("Erro ao carregar locais", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [page, limit]);

  async function handleDelete() {
    if (!localDelete) return;

    try {
      await deleteLocalAdmin(localDelete.id);
      showToast("Local excluído com sucesso", "success");
      setOpenDelete(false);
      setLocalDelete(null);
      load();
    } catch {
      showToast("Erro ao excluir local", "error");
    }
  }

  const columns: TableColumn<any>[] = useMemo(
    () => [
      {
        header: "Local",
        render: (l) => (
          <div>
            <div className="font-medium">{l.nome}</div>
            <div className="text-xs text-slate-500">
              {l.descricao || "-"}
            </div>
          </div>
        ),
      },
      {
        header: "Status",
        render: (l) => (
          <span
            className={`br-badge ${
              l.ativo ? "br-badge--green" : "br-badge--red"
            }`}
          >
            {l.ativo ? "Ativo" : "Inativo"}
          </span>
        ),
      },
      {
        header: "Ações",
        render: (l) => (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                setLocalEdit(l);
                setOpenModal(true);
              }}
            >
              Editar
            </Button>

            <Button
              variant="danger"
              onClick={() => {
                setLocalDelete(l);
                setOpenDelete(true);
              }}
            >
              Excluir
            </Button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="title">Locais</h1>
        <Button
          onClick={() => {
            setLocalEdit(null);
            setOpenModal(true);
          }}
        >
          Novo Local
        </Button>
      </div>

      <Table
        columns={columns}
        data={locais}
        loading={loading}
        emptyMessage="Nenhum local cadastrado"
        rowKey={(row) => row.id}
      />

      <Pagination
        pagina={page}
        totalPaginas={totalPages}
        limite={limit}
        onPageChange={setPage}
        onLimitChange={(l) => {
          setLimit(l);
          setPage(1);
        }}
      />

      {/* Criar / Editar */}
      <LocalModal
        open={openModal}
        local={localEdit}
        onClose={() => setOpenModal(false)}
        onSubmit={async (data) => {
          if (localEdit) {
            await updateLocalAdmin(localEdit.id, data);
            showToast("Local atualizado com sucesso", "success");
          } else {
            await createLocalAdmin(data);
            showToast("Local criado com sucesso", "success");
          }

          setOpenModal(false);
          load();
        }}
      />

      {/* Confirmação de exclusão */}
      <ConfirmDeleteModal
        open={openDelete}
        title="Excluir local"
        description={`Deseja excluir o local "${localDelete?.nome}"?`}
        onCancel={() => setOpenDelete(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
