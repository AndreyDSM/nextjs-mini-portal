"use client";

import { useEffect, useMemo, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { Button } from "@/src/components/ui/Button/Button";
import { Table, type TableColumn } from "@/src/components/ui/Table";

import {
  listServidoresAdmin,
  createServidorAdmin,
} from "@/src/services/servidoresRemuneracao";

import type { ServidorDTO } from "@/src/types/servidoresRemuneracao";

import NovoServidorModal from "@/src/components/modules/servidores/NovoServidorModal";
import VinculosServidorModal from "@/src/components/modules/servidores/VinculosServidorModal";
import RemuneracaoServidorModal from "@/src/components/modules/servidores/RemuneracaoServidorModal";

type ServidorForm = {
  nome: string;
  cpf?: string;
  matricula?: string;
};

export default function ServidoresAdminPage() {
  const { showToast } = useToast();

  const [openNovoServidor, setOpenNovoServidor] = useState(false);
  const [loading, setLoading] = useState(true);
  const [servidores, setServidores] = useState<ServidorDTO[]>([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [servidorSelecionado, setServidorSelecionado] = useState<string | null>(
    null
  );
  const [openVinculos, setOpenVinculos] = useState(false);
  const [openRemuneracao, setOpenRemuneracao] = useState(false);

  const emptyServidorForm: ServidorForm = {
    nome: "",
    cpf: "",
    matricula: "",
  };

  const [servidorForm, setServidorForm] =
    useState<ServidorForm>(emptyServidorForm);

  async function loadServidores() {
    setLoading(true);
    try {
      const res = await listServidoresAdmin({ page, limit });

      if (!res?.sucesso) {
        throw new Error("Erro ao buscar servidores");
      }

      setServidores(res.servidores || []);
      setTotalPages(res.totalPaginas || 1);
    } catch (err) {
      console.error(err);
      showToast("Erro ao carregar servidores", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServidores();
  }, [page, limit]);

  async function handleCreateServidor() {
    const payload = {
      nome: servidorForm.nome,
      cpf: servidorForm.cpf?.replace(/\D/g, "") || undefined,
      matricula: servidorForm.matricula || undefined,
    };

    const res = await createServidorAdmin(payload);

    if (!res?.sucesso) {
      throw new Error("Erro ao criar servidor");
    }

    setOpenNovoServidor(false);
    setServidorForm(emptyServidorForm);
    await loadServidores();
  }

  const columns: TableColumn<ServidorDTO>[] = useMemo(
    () => [
      {
        header: "Servidor",
        render: (s) => (
          <div>
            <div className="font-medium text-slate-800">{s.nome}</div>
            <div className="text-xs text-slate-500">
              Criado em {new Date(s.criadoEm).toLocaleDateString("pt-BR")}
            </div>
          </div>
        ),
      },
      {
        header: "Matrícula",
        render: (s) => <span>{s.matricula || "-"}</span>,
      },
      {
        header: "Vínculo atual",
        render: (s) => {
          const vinculoAtual = s.vinculos?.[0];
          if (!vinculoAtual) return <span className="text-slate-400">Sem vínculo ativo</span>;

          return (
            <div>
              <div className="font-medium">{vinculoAtual.cargo.nome}</div>
              <div className="text-xs text-slate-500">{vinculoAtual.orgao.nome}</div>
            </div>
          );
        },
      },
      {
        header: "Status",
        className: "br-text-center",
        render: (s) => (
          <span className={`br-badge ${s.ativo ? "br-badge--green" : "br-badge--red"}`}>
            {s.ativo ? "Ativo" : "Inativo"}
          </span>
        ),
      },
      {
        header: "Ações",
        className: "br-text-right",
        render: (s) => (
          <div className="br-actions">
            <Button
              onClick={() => {
                setServidorSelecionado(s.id);
                setOpenVinculos(true);
              }}
            >
              Vínculos
            </Button>

            <Button
              onClick={() => {
                setServidorSelecionado(s.id);
                setOpenRemuneracao(true);
              }}
            >
              Remuneração
            </Button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="title">Servidores</h1>

        <Button className="btn-primary" onClick={() => setOpenNovoServidor(true)}>
          Novo Servidor
        </Button>
      </div>

      {/* TABELA (reutilizável) */}
      <Table
        columns={columns}
        data={servidores}
        loading={loading}
        emptyMessage="Nenhum servidor encontrado"
        rowKey={(row) => row.id}
      />

      {servidorSelecionado && (
        <VinculosServidorModal
          open={openVinculos}
          servidorId={servidorSelecionado}
          onClose={() => setOpenVinculos(false)}
        />
      )}

      {servidorSelecionado && (
        <RemuneracaoServidorModal
          open={openRemuneracao}
          servidorId={servidorSelecionado}
          onClose={() => setOpenRemuneracao(false)}
          onSaved={loadServidores}
        />
      )}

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

      <NovoServidorModal
        open={openNovoServidor}
        form={servidorForm}
        setForm={setServidorForm}
        onSubmit={handleCreateServidor}
        onClose={() => setOpenNovoServidor(false)}
      />
    </div>
  );
}
