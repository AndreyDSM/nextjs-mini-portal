"use client";

import { useEffect, useMemo, useState } from "react";
import { Table, TableColumn } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button/Button";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useToast } from "@ui/toast";

import {
  listItensAdmin,
  createItemAdmin,
  updateItemAdmin,
  deleteItemAdmin,
  listCategoriasAdmin,
} from "@/services/almoxarifado";

import ItemModal from "@/components/modules/almoxarifado/ItemModal";
import ConfirmDeleteModal from "@/components/modules/almoxarifado/ConfirmDeleteModal";

export default function ItensPage() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [itens, setItens] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);

  const [openModal, setOpenModal] = useState(false);
  const [itemEdit, setItemEdit] = useState<any | null>(null);

  const [openDelete, setOpenDelete] = useState(false);
  const [itemDelete, setItemDelete] = useState<any | null>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function load() {
    setLoading(true);
    try {
      const [resItens, resCategorias] = await Promise.all([
        listItensAdmin({ page, limit }),
        listCategoriasAdmin({ limit: 100 }),
      ]);

      setItens(resItens.data || []);
      setCategorias(resCategorias.data || []);
      setTotalPages(resItens.pagination?.totalPages || 1);
    } catch {
      showToast("Erro ao carregar itens", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [page, limit]);

  async function handleDelete() {
    if (!itemDelete) return;

    try {
      await deleteItemAdmin(itemDelete.id);
      showToast("Item excluído com sucesso", "success");
      setOpenDelete(false);
      setItemDelete(null);
      load();
    } catch {
      showToast("Erro ao excluir item", "error");
    }
  }

  const columns: TableColumn<any>[] = useMemo(
    () => [
      {
        header: "Item",
        render: (i) => (
          <div>
            <div className="font-medium">{i.nome}</div>
            <div className="text-xs text-slate-500">
              Código: {i.codigo}
            </div>
          </div>
        ),
      },
      {
        header: "Categoria",
        render: (i) => i.categoria?.nome ?? "-",
      },
      {
        header: "Unidade",
        render: (i) => i.unidadeMedida,
      },
      {
        header: "Status",
        render: (i) => (
          <span className={`br-badge ${i.ativo ? "br-badge--green" : "br-badge--red"}`}>
            {i.ativo ? "Ativo" : "Inativo"}
          </span>
        ),
      },
      {
        header: "Ações",
        render: (i) => (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                setItemEdit(i);
                setOpenModal(true);
              }}
            >
              Editar
            </Button>

            <Button
              variant="danger"
              onClick={() => {
                setItemDelete(i);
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
        <h1 className="title">Itens</h1>
        <Button
          onClick={() => {
            setItemEdit(null);
            setOpenModal(true);
          }}
        >
          Novo Item
        </Button>
      </div>

      <Table
        columns={columns}
        data={itens}
        loading={loading}
        emptyMessage="Nenhum item cadastrado"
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

      <ItemModal
        open={openModal}
        item={itemEdit}
        categorias={categorias}
        onClose={() => setOpenModal(false)}
        onSubmit={async (data) => {
          if (itemEdit) {
            await updateItemAdmin(itemEdit.id, data);
            showToast("Item atualizado com sucesso", "success");
          } else {
            await createItemAdmin(data);
            showToast("Item criado com sucesso", "success");
          }

          setOpenModal(false);
          load();
        }}
      />

      <ConfirmDeleteModal
        open={openDelete}
        title="Excluir item"
        description={`Deseja excluir o item "${itemDelete?.nome}"?`}
        onCancel={() => setOpenDelete(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
