"use client";

import { useEffect, useMemo, useState } from "react";
import { Table, TableColumn } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button/Button";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useToast } from "@ui/toast";

import {
  listCategoriasAdmin,
  createCategoriaAdmin,
  updateCategoriaAdmin,
  deleteCategoriaAdmin,
} from "@/services/almoxarifado";

import CategoriaModal from "@/components/modules/almoxarifado/CategoriaModal";
import ConfirmDeleteModal from "@/components/modules/almoxarifado/ConfirmDeleteModal";

import { CategoriaDTO } from "@/types/almoxarifado";

export default function CategoriasAdminPage() {
  const { showToast } = useToast();

  const [data, setData] = useState<CategoriaDTO[]>([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [categoriaEdit, setCategoriaEdit] = useState<CategoriaDTO | null>(null);

  const [openDelete, setOpenDelete] = useState(false);
  const [categoriaDelete, setCategoriaDelete] =
    useState<CategoriaDTO | null>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function loadData() {
    setLoading(true);
    try {
      const res = await listCategoriasAdmin({ page, limit });
      setData(res.data || []);
      setTotalPages(res.pagination?.totalPages || 1);
    } catch {
      showToast("Erro ao carregar categorias", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [page, limit]);

  async function handleDelete() {
    if (!categoriaDelete) return;

    try {
      await deleteCategoriaAdmin(categoriaDelete.id);
      showToast("Categoria excluída com sucesso", "success");
      setOpenDelete(false);
      setCategoriaDelete(null);
      loadData();
    } catch {
      showToast("Erro ao excluir categoria", "error");
    }
  }

  const columns: TableColumn<CategoriaDTO>[] = useMemo(
    () => [
      { header: "Nome", render: (c) => c.nome },
      { header: "Descrição", render: (c) => c.descricao || "-" },
      {
        header: "Ações",
        render: (c) => (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                setCategoriaEdit(c);
                setOpenModal(true);
              }}
            >
              Editar
            </Button>

            <Button
              variant="danger"
              onClick={() => {
                setCategoriaDelete(c);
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
        <h1 className="title">Categorias</h1>
        <Button
          onClick={() => {
            setCategoriaEdit(null);
            setOpenModal(true);
          }}
        >
          Nova Categoria
        </Button>
      </div>

      <Table
        columns={columns}
        data={data}
        loading={loading}
        rowKey={(row) => row.id}
        emptyMessage="Nenhuma categoria encontrada"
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

      {/* Cadastro / Edição */}
      <CategoriaModal
        open={openModal}
        categoria={categoriaEdit}
        onClose={() => setOpenModal(false)}
        onSubmit={async (payload) => {
          if (categoriaEdit) {
            await updateCategoriaAdmin(categoriaEdit.id, payload);
            showToast("Categoria atualizada com sucesso", "success");
          } else {
            await createCategoriaAdmin(payload);
            showToast("Categoria criada com sucesso", "success");
          }

          setOpenModal(false);
          loadData();
        }}
      />

      {/* Confirmação de exclusão */}
      <ConfirmDeleteModal
        open={openDelete}
        title="Excluir categoria"
        description={`Deseja excluir a categoria "${categoriaDelete?.nome}"?`}
        onCancel={() => setOpenDelete(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
