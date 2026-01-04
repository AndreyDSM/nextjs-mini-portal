"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Button } from "@/src/components/ui/Button/Button";
import { Input } from "@/src/components/ui/Input/input";
import { Modal } from "@/src/components/ui/Modal";

import {
  listDocumentosAdmin,
  createDocumentoAdmin,
  deleteDocumentoAdmin,
} from "@/src/services/licitacoesAdmin";

import { ExcluirDocumentoModal } from "./ExcluirDocumentoModal";
import { Select } from "@/src/components/ui/Input/select";

const TIPOS_DOCUMENTO = [
  { value: "EDITAL", label: "Edital" },
  { value: "AVISO", label: "Aviso" },
  { value: "ATA", label: "Ata" },
  { value: "CONTRATO", label: "Contrato" },
  { value: "TERMO_ADITIVO", label: "Termo Aditivo" },
  { value: "PARECER", label: "Parecer Técnico" },
  { value: "OUTROS", label: "Outros" },
];


export function DocumentosModal({
  processo,
  onClose,
  onSuccess,
}: {
  processo: any;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();

  const [documentos, setDocumentos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [docExcluir, setDocExcluir] = useState<any | null>(null);

  const processoPublicado = processo.status === "PUBLICADO";

  const [form, setForm] = useState({
    tipo: "",
    descricao: "",
    arquivo: null as File | null,
  });

  async function carregarDocumentos() {
    const resp = await listDocumentosAdmin(processo.id);
    if (resp.sucesso) {
      setDocumentos(resp.data);
    }
  }

  useEffect(() => {
    carregarDocumentos();
  }, []);

  async function criarDocumento() {
    if (!form.tipo || !form.descricao || !form.arquivo) {
      showToast("Preencha todos os campos e selecione o arquivo", "error");
      return;
    }

    const formData = new FormData();
    formData.append("tipo", form.tipo);
    formData.append("descricao", form.descricao);
    formData.append("arquivo", form.arquivo);

    setLoading(true);

    const resp = await createDocumentoAdmin(processo.id, formData);

    if (resp.sucesso) {
      showToast("Documento anexado com sucesso", "success");
      setForm({ tipo: "", descricao: "", arquivo: null });
      carregarDocumentos();
      onSuccess();
    } else {
      showToast(resp.erro || "Erro ao anexar documento", "error");
    }

    setLoading(false);
  }

  async function confirmarExclusao() {
    if (!docExcluir) return;

    setLoading(true);

    const resp = await deleteDocumentoAdmin(processo.id, docExcluir.id);

    if (resp.sucesso) {
      showToast("Documento excluído", "success");
      setDocExcluir(null);
      carregarDocumentos();
      onSuccess();
    } else {
      showToast(resp.erro || "Erro ao excluir documento", "error");
    }

    setLoading(false);
  }

  return (
    <>
      <div className="w-full max-w-4xl">
        <h2 className="text-lg font-semibold mb-4">
          Documentos do processo
        </h2>

        {/* FORMULÁRIO */}
        {!processoPublicado && (
          <div className="section-card mb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <Select
                label="Tipo do documento"
                value={form.tipo}
                options={TIPOS_DOCUMENTO}
                onChange={(e) =>
                  setForm({ ...form, tipo: e.target.value })
                }
                error={!form.tipo ? "Selecione o tipo do documento" : undefined}
              />

              <Input
                label="Descrição"
                value={form.descricao}
                onChange={(e) =>
                  setForm({ ...form, descricao: e.target.value })
                }
              />

              <div>
                <label className="label-default">Arquivo</label>
                <input
                  type="file"
                  className="input-default"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      arquivo: e.target.files?.[0] || null,
                    })
                  }
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <Button onClick={criarDocumento} disabled={loading}>
                {loading ? "Enviando..." : "Anexar documento"}
              </Button>
            </div>
          </div>
        )}

        {/* LISTAGEM */}
        {documentos.length === 0 && (
          <p className="text-sm text-slate-500">
            Nenhum documento anexado.
          </p>
        )}

        {documentos.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descrição</th>
                <th>Arquivo</th>
                {!processoPublicado && <th>Ações</th>}
              </tr>
            </thead>
            <tbody>
              {documentos.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.tipo}</td>
                  <td>{doc.descricao}</td>
                  <td>
                    <a
                      href={doc.urlPublica}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      Abrir
                    </a>
                  </td>
                  {!processoPublicado && (
                    <td>
                      <Button
                        className="btn-danger"
                        onClick={() => setDocExcluir(doc)}
                      >
                        Excluir
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-6 flex justify-end">
          <Button className="btn-secondary" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>

      {/* MODAL EXCLUSÃO */}
      {docExcluir && (
        <Modal open onClose={() => setDocExcluir(null)}>
          <ExcluirDocumentoModal
            documento={docExcluir}
            loading={loading}
            onClose={() => setDocExcluir(null)}
            onConfirm={confirmarExclusao}
          />
        </Modal>
      )}
    </>
  );
}
