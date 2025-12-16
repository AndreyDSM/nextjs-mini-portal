"use client";

import "./style.css";
import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { GestorFormModal } from "@/src/components/modules/organizacional/GestorFormModal";
import type { GestorFormState } from "@/src/types/organizacional";

import {
  listOrgaosAdmin,
  createOrgaoAdmin,
  updateOrgaoAdmin,
  deleteOrgaoAdmin,
  listGestoresAdmin,
  createGestorAdmin,
  updateGestorAdmin,
  deleteGestorAdmin,
  vincularGestorOrgaoAdmin,
  listGestoresPorOrgaoAdmin,
  desvincularGestorOrgaoAdmin,
} from "@/src/services/organizacional";

import type {
  OrgaoForm,
  OrgaoDTO,
  GestorForm,
} from "@/src/types/organizacional";

import { OrgaoModal } from "@/src/components/modules/organizacional/OrgaoModal";
import { DeleteConfirmModal } from "@/src/components/modules/organizacional/DeleteConfirmModal";
import { GestoresOrgaoModal } from "@/src/components/modules/organizacional/GestoresOrgaoModal";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";

function mapOrgaoToForm(orgao: OrgaoDTO): OrgaoForm {
  const enderecos =
    orgao.enderecos && orgao.enderecos.length > 0
      ? orgao.enderecos.map((e) => ({
          cep: e.cep ?? "",
          logradouro: e.logradouro ?? "",
          numero: e.numero ?? "",
          complemento: e.complemento ?? "",
          bairro: e.bairro ?? "",
          cidade: e.cidade ?? "",
          estado: e.estado ?? "",
        }))
      : [
          {
            cep: "",
            logradouro: "",
            numero: "",
            complemento: "",
            bairro: "",
            cidade: "",
            estado: "",
          },
        ];

  const telefones =
    orgao.telefones && orgao.telefones.length > 0
      ? orgao.telefones.map((t) => ({
          telefone: t.telefone ?? "",
          tipo: t.tipo ?? "",
        }))
      : [
          {
            telefone: "",
            tipo: "",
          },
        ];

  return {
    nome: orgao.nome ?? "",
    sigla: orgao.sigla ?? "",
    tipo: orgao.tipo,
    descricao: orgao.descricao ?? "",
    enderecos,
    telefones,
  };
}


export default function OrganizacionalAdminPage() {
  const { showToast } = useToast();

  /* ---------------- FORM PADRÃO ---------------- */
  const emptyOrgaoForm: OrgaoForm = {
    nome: "",
    sigla: "",
    tipo: undefined,
    descricao: "",

    enderecos: [
      {
        cep: "",
        logradouro: "",
        numero: "",
        complemento: "",
        bairro: "",
        cidade: "",
        estado: "",
      },
    ],

    telefones: [
      {
        telefone: "",
        tipo: "",
      },
    ],
  };

  const emptyGestorForm: GestorFormState = {
    nome: "",
    cargo: "",
    email: "",
    telefone: "",
    fotoFile: null,
  };


  /* ---------------- ÓRGÃOS ---------------- */
  const [orgaos, setOrgaos] = useState<OrgaoDTO[]>([]);
  const [loadingOrgaos, setLoadingOrgaos] = useState(true);
  const [pageOrgaos, setPageOrgaos] = useState(1);
  const [totalPagesOrgaos, setTotalPagesOrgaos] = useState(1);
  const [limitOrgaos, setLimitOrgaos] = useState(10);

  const [modalOrgaoOpen, setModalOrgaoOpen] = useState(false);
  const [editingOrgao, setEditingOrgao] = useState<OrgaoDTO | null>(null);
  const [orgaoForm, setOrgaoForm] = useState<OrgaoForm>(emptyOrgaoForm);

  /* ---------------- GESTORES ---------------- */
  const [gestores, setGestores] = useState<GestorForm[]>([]);
  const [pageGestores, setPageGestores] = useState(1);
  const [totalPagesGestores, setTotalPagesGestores] = useState(1);
  const [limitGestores, setLimitGestores] = useState(50);

  const [modalGestorOpen, setModalGestorOpen] = useState(false);
  const [editingGestor, setEditingGestor] = useState<GestorForm | null>(null);
  const [gestorForm, setGestorForm] = useState<GestorFormState>(emptyGestorForm);

  /* ---------------- DETALHES ---------------- */
  const [detalhesOrgao, setDetalhesOrgao] = useState<OrgaoDTO | null>(null);
  const [gestoresVinculados, setGestoresVinculados] = useState<GestorForm[]>([]);
  const [detalhesOpen, setDetalhesOpen] = useState(false);

  /* ---------------- DELETE ---------------- */
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState("");
  const [deleteType, setDeleteType] = useState<"orgao" | "gestor">("orgao");

  /* ---------------- LOADERS ---------------- */
  async function loadOrgaos(page = pageOrgaos, limit = limitOrgaos) {
    setLoadingOrgaos(true);
    try {
      const res = await listOrgaosAdmin({ page, limit });
      setOrgaos(res.data || []);
      setPageOrgaos(res.pagination.page);
      setTotalPagesOrgaos(res.pagination.totalPages);
    } catch {
      showToast("Erro ao carregar órgãos", "error");
    } finally {
      setLoadingOrgaos(false);
    }
  }

  function gestorFormToFormData(form: GestorFormState): FormData {
    const fd = new FormData();
  
    fd.append("nome", form.nome);
    fd.append("cargo", form.cargo);
  
    if (form.email) fd.append("email", form.email);
    if (form.telefone) fd.append("telefone", form.telefone);
    if (form.inicioGestao) fd.append("inicioGestao", form.inicioGestao);
    if (form.fimGestao) fd.append("fimGestao", form.fimGestao);
  
    if (form.fotoFile) fd.append("foto", form.fotoFile);
  
    return fd;
  }
  

  async function loadGestores(page = pageGestores, limit = limitGestores) {
    try {
      const res = await listGestoresAdmin({ page, limit });
      setGestores(res.data || []);
      setPageGestores(res.pagination.page);
      setTotalPagesGestores(res.pagination.totalPages);
    } catch {
      showToast("Erro ao carregar gestores", "error");
    }
  }

  async function loadGestoresDoOrgao(orgaoId: string) {
    try {
      const res = await listGestoresPorOrgaoAdmin(orgaoId);
      setGestoresVinculados(res.data || []);
    } catch {
      showToast("Erro ao carregar gestores do órgão", "error");
    }
  }

  useEffect(() => {
    loadOrgaos();
  }, [pageOrgaos, limitOrgaos]);

  useEffect(() => {
    loadGestores();
  }, [pageGestores, limitGestores]);

  /* ---------------- SUBMIT ---------------- */
  async function handleSubmitOrgao() {
    try {
      const res = editingOrgao
        ? await updateOrgaoAdmin(editingOrgao.id, orgaoForm)
        : await createOrgaoAdmin(orgaoForm);

      if (!res.sucesso) throw new Error();

      showToast("Órgão salvo com sucesso", "success");
      setModalOrgaoOpen(false);
      loadOrgaos();
    } catch {
      showToast("Erro ao salvar órgão", "error");
    }
  }

  async function handleSubmitGestor() {
    try {
      const formData = gestorFormToFormData(gestorForm);

      const res = editingGestor
        ? await updateGestorAdmin(editingGestor.id!, formData)
        : await createGestorAdmin(formData);

      if (!res.sucesso) throw new Error();

      showToast("Gestor salvo com sucesso", "success");
      setModalGestorOpen(false);
      loadGestores();
    } catch {
      showToast("Erro ao salvar gestor", "error");
    }
  }


  /* ---------------- DELETE ---------------- */
  async function confirmDelete() {
    if (!deleteId) return;

    try {
      deleteType === "orgao"
        ? await deleteOrgaoAdmin(deleteId)
        : await deleteGestorAdmin(deleteId);

      showToast("Registro excluído com sucesso", "success");
      loadOrgaos();
      loadGestores();
    } catch {
      showToast("Erro ao excluir", "error");
    } finally {
      setDeleteId(null);
    }
  }

  /* ---------------- UI ---------------- */
  return (
    <div>
      <h1 className="title">Estrutura Organizacional</h1>

      <div className="section">
        <div className="section-header">
          <button
            className="btn-primary"
            onClick={() => {
              setEditingOrgao(null);
              setOrgaoForm(emptyOrgaoForm);
              setModalOrgaoOpen(true);
            }}
          >
            Novo Órgão
          </button>
        </div>

        {loadingOrgaos ? (
          <p>Carregando...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Sigla</th>
                <th>Tipo</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {orgaos.map((o) => (
                <tr key={o.id}>
                  <td>{o.nome}</td>
                  <td>{o.sigla}</td>
                  <td>{o.tipo}</td>
                  <td className="actions">
                    <button
                      onClick={async () => {
                        setDetalhesOrgao(o);
                        await loadGestoresDoOrgao(o.id);
                        setDetalhesOpen(true);
                      }}
                    >
                      Detalhes
                    </button>

                    <button
                      onClick={() => {
                        setEditingOrgao(o);
                        setOrgaoForm(mapOrgaoToForm(o));
                        setModalOrgaoOpen(true);
                      }}
                    >
                      Editar
                    </button>


                    <button
                      onClick={() => {
                        setDeleteId(o.id);
                        setDeleteName(o.nome);
                        setDeleteType("orgao");
                      }}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <Pagination
          pagina={pageOrgaos}
          totalPaginas={totalPagesOrgaos}
          limite={limitOrgaos}
          onPageChange={setPageOrgaos}
          onLimitChange={(limit) => {
            setLimitOrgaos(limit);
            setPageOrgaos(1);
          }}
        />
      </div>

      {/* MODAIS */}

      <GestorFormModal
        open={modalGestorOpen}
        form={gestorForm}
        setForm={setGestorForm}
        onSubmit={handleSubmitGestor}
        onClose={() => setModalGestorOpen(false)}
      />


<OrgaoModal
  open={modalOrgaoOpen}
  isEditing={!!editingOrgao}
  form={orgaoForm}
  setForm={setOrgaoForm}
  onSubmit={handleSubmitOrgao}
  onClose={() => setModalOrgaoOpen(false)}
/>


      <DeleteConfirmModal
        open={!!deleteId}
        pergunta={`Deseja excluir ${deleteType} "${deleteName}"?`}
        onConfirm={confirmDelete}
        onClose={() => setDeleteId(null)}
      />


      {detalhesOpen && detalhesOrgao && (
        <GestoresOrgaoModal
          orgaoId={detalhesOrgao.id}
          orgaoNome={detalhesOrgao.nome}

          gestoresDisponiveis={gestores}
          gestoresVinculados={gestoresVinculados}

          onVincular={async (orgaoId, gestorId) => {
            const res = await vincularGestorOrgaoAdmin(orgaoId, gestorId);
            await loadGestoresDoOrgao(orgaoId);
            return res;
          }}

          onDesvincular={async (orgaoId, gestorId) => {
            const res = await desvincularGestorOrgaoAdmin(orgaoId, gestorId);
            await loadGestoresDoOrgao(orgaoId);
            return res;
          }}

          onReload={() => loadGestoresDoOrgao(detalhesOrgao.id)}

          onCreateGestor={() => {
            setDetalhesOpen(false);
            setEditingGestor(null);
            setGestorForm(emptyGestorForm);
            setModalGestorOpen(true);
          }}

          onClose={() => setDetalhesOpen(false)}
        />
      )}

    </div>
  );
}
