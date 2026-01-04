"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Modal } from "@/src/components/ui/Modal";
import { Button } from "@/src/components/ui//Button/Button";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { getProcessoAdmin } from "@/src/services/licitacoesAdmin";
import { formatCurrencyBR } from "@/src/core/utils/utils";

import {
  GerenciarFasesModal,
  LotesModal,
  ItensModal,
  DocumentosModal,
  PublicarProcessoModal,
} from "../../../../components/modules/licitacoes";

import {
  FiLayers,
  FiBox,
  FiList,
  FiFileText,
  FiUpload,
  FiDollarSign,
} from "react-icons/fi";
import { ParticipantesModal } from "../../../../components/modules/licitacoes/ParticipantesModal";
import { PropostasModal } from "../../../../components/modules/licitacoes/PropostasModal";
import { ContratosModal } from "@/src/components/modules/licitacoes/ContratosModal";

export default function LicitacaoDetalhesPage() {
  const { id } = useParams<{ id: string }>();
  const { showToast } = useToast();

  const [processo, setProcesso] = useState<any>(null);
  const [modal, setModal] = useState<
    null | "fases" | "lotes" | "itens" | "docs" | "publicar" | "participantes" | "propostas" | "contratos"
  >(null);

  async function carregar() {
    const json = await getProcessoAdmin(id);
    if (json.sucesso) {
      setProcesso(json.data);
    } else {
      showToast("Erro ao carregar processo", "error");
    }
  }

  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }

  useEffect(() => {
    carregar();
  }, []);

  if (!processo) {
    return <p className="text-slate-500">Carregando processo...</p>;
  }

  return (
    <div className="space-y-2">
      {/* 🔹 CABEÇALHO */}
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-800">
          Processo {processo.numeroProcesso}/{processo.ano}
        </h1>

        <p className="text-sm text-slate-500">
          {processo.orgaoNome}
        </p>

        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${processo.status === "RASCUNHO"
            ? "bg-yellow-100 text-yellow-800"
            : "bg-green-100 text-green-800"
            }`}
        >
          {processo.status}
        </span>
      </header>

      {/* 🔹 MENU DE AÇÕES */}
      <div className="rounded-lg flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setModal("fases")}>
            <FiLayers /> Fases
          </Button>

          <Button onClick={() => setModal("lotes")}>
            <FiBox /> Lotes
          </Button>

          <Button onClick={() => setModal("itens")}>
            <FiList /> Itens
          </Button>

          <Button onClick={() => setModal("docs")}>
            <FiFileText /> Documentos
          </Button>

          <Button onClick={() => setModal("participantes")}>
            👥 Participantes
          </Button>

          <Button onClick={() => setModal("propostas")}>
            <FiDollarSign /> Propostas
          </Button>

          <Button onClick={() => setModal("contratos")}>
            📄 Contratos
          </Button>


        </div>

        {processo.status === "RASCUNHO" && (
          <Button
            className="btn-primary"
            onClick={() => setModal("publicar")}
          >
            <FiUpload /> Publicar
          </Button>
        )}
      </div>

      {/* 🔹 INFORMAÇÕES DO PROCESSO */}
      <section className="rounded-lg border bg-white p-1">
        <h2 className="text-lg font-semibold mb-3">
          Informações do Processo
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Status:</strong> {processo.status}
          </div>

          <div>
            <strong>Modalidade:</strong> {processo.modalidade}
          </div>

          <div>
            <strong>Critério de Julgamento:</strong>{" "}
            {processo.criterioJulgamento}
          </div>

          <div>
            <strong>Valor Estimado:</strong>{" "}
            {money(processo.valorEstimado)}
          </div>

          <div>
            <strong>Data de Abertura:</strong>{" "}
            {new Date(processo.dataAbertura).toLocaleDateString("pt-BR")}
          </div>

          <div className="md:col-span-2">
            <strong>Objeto:</strong>
            <p className="mt-1 text-slate-600">
              {processo.objeto}
            </p>
          </div>
        </div>
      </section>

      {/* 🔹 MODAIS */}
      {modal === "fases" && (
        <Modal open onClose={() => setModal(null)}>
          <GerenciarFasesModal
            processo={processo}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modal === "lotes" && (
        <Modal open onClose={() => setModal(null)}>
          <LotesModal
            processo={processo}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modal === "itens" && (
        <Modal open onClose={() => setModal(null)}>
          <ItensModal
            processo={processo}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modal === "docs" && (
        <Modal open onClose={() => setModal(null)}>
          <DocumentosModal
            processo={processo}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modal === "participantes" && (
        <Modal open onClose={() => setModal(null)}>
          <ParticipantesModal
            processo={processo}
            onClose={() => setModal(null)}
          />
        </Modal>
      )}


      {modal === "propostas" && (
        <Modal open onClose={() => setModal(null)}>
          <PropostasModal
            processo={processo}
            onClose={() => setModal(null)}
          />
        </Modal>
      )}

      {modal === "contratos" && (
        <Modal open onClose={() => setModal(null)}>
          <ContratosModal
            processo={processo}
            onClose={() => setModal(null)}
          />
        </Modal>
      )}


      {modal === "publicar" && (
        <Modal open onClose={() => setModal(null)}>
          <PublicarProcessoModal
            processo={processo}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>


      )}
    </div>
  );
}
