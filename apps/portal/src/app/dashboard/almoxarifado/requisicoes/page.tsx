"use client";

import { useEffect, useMemo, useState } from "react";
import { Table, type TableColumn } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button/Button";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useToast } from "@ui/toast";
import { AlmoxarifadoStatusRequisicao } from "@brportais/prisma";
import AtenderRequisicaoModal from "@/components/modules/almoxarifado/AtenderRequisicaoModal";

import {
  listRequisicoesAdmin,
  aprovarRequisicao,
  atenderRequisicao,
  cancelarRequisicao,
  createRequisicao,
  listItensAdmin,
  listLocaisAdmin,
} from "@/services/almoxarifado";

import { listOrgaosAdmin } from "@/services/organizacional";

import RequisicaoModal from "@/components/modules/almoxarifado/RequisicaoModal";
import RequisicaoAtendimentoModal from "@/components/modules/almoxarifado/RequisicaoAtendimentoModal";
import CancelarRequisicaoModal from "@/components/modules/almoxarifado/CancelarRequisicaoModal";

import type { RequisicaoDTO } from "@/types/almoxarifado";

type Option = { id: string; nome: string };
type PerfilAlmoxarifado = "SOLICITANTE" | "ALMOXARIFE" | "GESTOR" | "ADMIN";

function erroAprovacao(codigo?: string) {
  switch (codigo) {
    case "REQUISICAO_NAO_PENDENTE_OU_INEXISTENTE":
      return "A requisição não está mais pendente ou não existe.";

    default:
      return "Erro ao aprovar requisição.";
  }
}


export default function RequisicoesPage() {
  const { showToast } = useToast();

  /* ============================
   * ESTADOS PRINCIPAIS
   * ============================ */
  const [perfilAlmoxarifado, setPerfilAlmoxarifado] =
    useState<PerfilAlmoxarifado | null>(null);

  const [openAtender, setOpenAtender] = useState(false);

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<RequisicaoDTO[]>([]);

  const [requisicaoSelecionada, setRequisicaoSelecionada] =
    useState<RequisicaoDTO | null>(null);

  /* ============================
   * MODAIS
   * ============================ */
  const [openNova, setOpenNova] = useState(false);
  const [openCancelar, setOpenCancelar] = useState(false);

  /* ============================
   * AUXILIARES
   * ============================ */
  const [itens, setItens] = useState<Option[]>([]);
  const [locais, setLocais] = useState<Option[]>([]);

  /* ============================
   * PAGINAÇÃO
   * ============================ */
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  function ErroAtendimento(codigo?: string) {
    switch (codigo) {
      case "ESTOQUE_INSUFICIENTE":
        return "Estoque insuficiente no local selecionado.";
  
      case "ITEM_NAO_PERTENCE_REQUISICAO":
        return "Item inválido para esta requisição.";
  
      case "QUANTIDADE_EXCEDE_SOLICITADA":
        return "Quantidade informada excede o solicitado.";
  
      case "REQUISICAO_NAO_APROVADA":
        return "A requisição não está aprovada para atendimento.";
  
      default:
        return "Erro ao atender requisição.";
    }
  }
  

  /* ============================
   * LOADERS
   * ============================ */
  async function loadRequisicoes() {
    setLoading(true);
    try {
      const res = await listRequisicoesAdmin({ page, limit });
      if (!res?.sucesso) throw new Error();
      setData(res.data ?? []);
      setTotalPages(res.pagination?.totalPages ?? 1);
    } catch {
      showToast("Erro ao carregar requisições", "error");
    } finally {
      setLoading(false);
    }
  }

  async function loadPerfil() {
    const res = await fetch("/api/auth/me", {
      credentials: "include",
    });

    const data = await res.json();

    const modulo = data.usuario.modulos.find(
      (m: any) => m.modulo === "ALMOXARIFADO"
    );

    setPerfilAlmoxarifado(modulo?.perfil ?? "ADMIN");
  }

  async function loadAuxiliares() {
    try {
      const [itemRes, localRes] = await Promise.all([
        listItensAdmin({ page: 1, limit: 100 }),
        listLocaisAdmin({ page: 1, limit: 100 }),
      ]);

      setItens(itemRes?.data ?? []);
      setLocais(localRes?.data ?? []);
    } catch {
      showToast("Erro ao carregar dados auxiliares", "error");
    }
  }

  useEffect(() => {
    loadRequisicoes();
    loadPerfil();
  }, [page, limit]);

  useEffect(() => {
    loadAuxiliares();
  }, []);

  /* ============================
   * TABELA
   * ============================ */
  const columns: TableColumn<RequisicaoDTO>[] = useMemo(
    () => [
      {
        header: "Protocolo",
        render: (r) => (
          <span className="font-mono text-xs">{r.id.slice(0, 8)}</span>
        ),
      },
      {
        header: "Órgão",
        render: (r) => r.orgao?.nome ?? "-",
      },
      {
        header: "Status",
        render: (r) => (
          <span className={`br-badge br-badge--${r.status.toLowerCase()}`}>
            {r.status}
          </span>
        ),
      },
      {
        header: "Criada em",
        render: (r) =>
          new Date(r.criadoEm).toLocaleDateString("pt-BR"),
      },
      {
        header: "Ações",
        className: "br-text-right",
        render: (r) => (
          <Button onClick={() => setRequisicaoSelecionada(r)}>
            Ações
          </Button>
        ),
      },
    ],
    []
  );

  /* ============================
   * HANDLERS
   * ============================ */
  async function handleAprovar() {
    if (!requisicaoSelecionada) return;
  
    try {
      const res = await aprovarRequisicao(requisicaoSelecionada.id);
  
      if (!res?.sucesso) {
        throw new Error(res?.erro);
      }
  
      showToast("Requisição aprovada com sucesso", "success");
  
      setRequisicaoSelecionada(null);
      loadRequisicoes();
    } catch (err: any) {
      showToast(
        erroAprovacao(err?.message),
        "error"
      );
    }
  }
  


  async function handleCancelar(motivo: string) {
    if (!requisicaoSelecionada) return;

    try {
      const res = await cancelarRequisicao(
        requisicaoSelecionada.id,
        motivo
      );

      if (!res?.sucesso) {
        throw new Error(res?.erro || "Erro ao cancelar requisição");
      }

      showToast("Requisição cancelada com sucesso", "success");

      setOpenCancelar(false);
      setRequisicaoSelecionada(null);
      loadRequisicoes();
    } catch (err) {
      showToast("Erro ao cancelar requisição", "error");
    }
  }


  /* ============================
   * RENDER
   * ============================ */
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="title">Requisições</h1>

        <Button className="btn-primary" onClick={() => setOpenNova(true)}>
          Nova Requisição
        </Button>
      </div>

      <Table
        columns={columns}
        data={data}
        loading={loading}
        emptyMessage="Nenhuma requisição encontrada"
        rowKey={(r) => r.id}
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

      {/* 🔹 Nova Requisição */}
      <RequisicaoModal
        open={openNova}
        onClose={() => setOpenNova(false)}
        itens={itens}
        onSubmit={async (payload) => {
          await createRequisicao(payload);
          setOpenNova(false);
          loadRequisicoes();
        }}
      />

      {/* 🔹 Modal de Ações */}
      {requisicaoSelecionada && perfilAlmoxarifado && (
        <RequisicaoAtendimentoModal
          open
          perfil={perfilAlmoxarifado}
          status={
            requisicaoSelecionada.status as AlmoxarifadoStatusRequisicao
          }
          onClose={() => setRequisicaoSelecionada(null)}
          onAprovar={handleAprovar}
          onAtender={() => setOpenAtender(true)}
          onCancelar={() => setOpenCancelar(true)}
        />
      )}

      {/* 🔹 Modal de Atendimento (ALMOXARIFE / GESTOR / ADMIN) */}
      {openAtender && requisicaoSelecionada && (
        <AtenderRequisicaoModal
          open
          requisicao={requisicaoSelecionada}
          locais={locais}
          onClose={() => setOpenAtender(false)}
          onConfirm={async (payload) => {
            const res = await atenderRequisicao(
              requisicaoSelecionada.id,
              payload
            );

            if (!res?.sucesso) {
              showToast(
                ErroAtendimento(res.erro),
                "error"
              );
              return;
            }            

            showToast("Requisição atendida com sucesso", "success");

            setOpenAtender(false);
            setRequisicaoSelecionada(null);
            loadRequisicoes();
          }}
        />
      )}



      {/* 🔹 Modal de Cancelamento */}
      {openCancelar && requisicaoSelecionada && (
        <CancelarRequisicaoModal
          open
          onClose={() => setOpenCancelar(false)}
          onConfirm={handleCancelar}
        />
      )}
    </div>
  );
}
