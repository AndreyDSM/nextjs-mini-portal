"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Modal } from "@/src/components/ui/Modal";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { getProcessoAdmin } from "@/src/services/licitacoesAdmin";

import {
  GerenciarFasesModal,
  LotesModal,
  ItensModal,
  DocumentosModal,
  PublicarProcessoModal,
} from "../modals";

//import "./style.css";

export default function LicitacaoDetalhesPage() {
  const { id } = useParams<{ id: string }>();
  const { showToast } = useToast();

  const [processo, setProcesso] = useState<any>(null);

  const [modalFases, setModalFases] = useState(false);
  const [modalLotes, setModalLotes] = useState(false);
  const [modalItens, setModalItens] = useState(false);
  const [modalDocs, setModalDocs] = useState(false);
  const [modalPublicar, setModalPublicar] = useState(false);

  async function carregar() {
    const json = await getProcessoAdmin(id);
    if (json.sucesso) {
      setProcesso(json.data);
    } else {
      showToast("Erro ao carregar processo", "error");
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  if (!processo) return <p>Carregando...</p>;

  return (
    <div className="licitacao-detalhes">
      <h1>
        Processo {processo.numeroProcesso}/{processo.ano}
      </h1>

      <p className="objeto">{processo.objeto}</p>

      <div className="info-grid">
        <div><strong>Status:</strong> {processo.status}</div>
        <div><strong>Modalidade:</strong> {processo.modalidade}</div>
        <div><strong>Critério:</strong> {processo.criterioJulgamento}</div>
        <div><strong>Valor estimado:</strong> R$ {processo.valorEstimado}</div>
        <div>
          <strong>Data de abertura:</strong>{" "}
          {new Date(processo.dataAbertura).toLocaleDateString("pt-BR")}
        </div>
      </div>

      <div className="actions-row">
        <button onClick={() => setModalFases(true)}>Fases</button>
        <button onClick={() => setModalLotes(true)}>Lotes</button>
        <button onClick={() => setModalItens(true)}>Itens</button>
        <button onClick={() => setModalDocs(true)}>Documentos</button>

        {processo.status === "RASCUNHO" && (
          <button className="btn-primary" onClick={() => setModalPublicar(true)}>
            Publicar
          </button>
        )}
      </div>

      {/* MODAIS */}
      {modalFases && (
        <Modal open onClose={() => setModalFases(false)}>
          <GerenciarFasesModal
            processo={processo}
            onClose={() => setModalFases(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modalLotes && (
        <Modal open onClose={() => setModalLotes(false)}>
          <LotesModal
            processo={processo}
            onClose={() => setModalLotes(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modalItens && (
        <Modal open onClose={() => setModalItens(false)}>
          <ItensModal
            processo={processo}
            onClose={() => setModalItens(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modalDocs && (
        <Modal open onClose={() => setModalDocs(false)}>
          <DocumentosModal
            processo={processo}
            onClose={() => setModalDocs(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modalPublicar && (
        <Modal open onClose={() => setModalPublicar(false)}>
          <PublicarProcessoModal
            processo={processo}
            onClose={() => setModalPublicar(false)}
            onSuccess={carregar}
          />
        </Modal>
      )}
    </div>
  );
}
