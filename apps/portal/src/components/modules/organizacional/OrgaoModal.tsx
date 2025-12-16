"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import type { OrganizacionalTipo } from "@brportais/prisma";

import type { OrgaoForm } from "@/src/types/organizacional";
import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { buscaCep } from "@/src/services/cep";
import { Select } from "@/src/components/ui/Input/select";

interface OrgaoModalProps {
  open: boolean;
  isEditing: boolean;
  form: OrgaoForm;
  setForm: Dispatch<SetStateAction<OrgaoForm>>;
  onSubmit: () => Promise<void>;
  onClose: () => void;
}

function validarFormulario(form: OrgaoForm): string | null {
  if (!form.nome || form.nome.trim().length < 3) {
    return "Informe o nome do órgão (mínimo de 3 caracteres)";
  }

  if (!form.tipo) {
    return "Selecione o tipo do órgão";
  }

  if (
    form.tipo !== "PREFEITURA" &&
    (!form.sigla || form.sigla.trim().length < 2)
  ) {
    return "A sigla é obrigatória para este tipo de órgão";
  }

  return null;
}

export function OrgaoModal({
  open,
  isEditing,
  form,
  setForm,
  onSubmit,
  onClose,
}: OrgaoModalProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const enderecos = form.enderecos.length > 0
    ? form.enderecos
    : [{ cep: "", logradouro: "", numero: "", complemento: "", bairro: "", cidade: "", estado: "" }];

  const telefones = form.telefones.length > 0
    ? form.telefones
    : [{ telefone: "", tipo: "" }];

  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-lg font-semibold mb-6">
        {isEditing ? "Editar Órgão" : "Novo Órgão"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* COLUNA ESQUERDA – DADOS DO ÓRGÃO */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">Dados do Órgão</h3>

          <Input
            label="Nome *"
            value={form.nome}
            onChange={(e) =>
              setForm(prev => ({ ...prev, nome: e.target.value }))
            }
          />

          <Input
            label="Sigla"
            placeholder="Ex: SEMED"
            value={form.sigla ?? ""}
            onChange={(e) =>
              setForm(prev => ({ ...prev, sigla: e.target.value }))
            }
          />

          <div className="flex flex-col w-full">
            <label className="mb-1 text-sm font-medium text-gray-700">Tipo *</label>
            <select
              className="h-10 px-3 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.tipo ?? ""}
              onChange={(e) =>
                setForm(prev => ({ ...prev, tipo: e.target.value as OrganizacionalTipo }))
              }
            >
              <option value="">Selecione</option>
              <option value="PREFEITURA">Prefeitura</option>
              <option value="SECRETARIA">Secretaria</option>
              <option value="CAMARA">Câmara</option>
              <option value="FUNDO">Fundo</option>
              <option value="AUTARQUIA">Autarquia</option>
              <option value="DEPARTAMENTO">Departamento</option>
              <option value="SETOR">Setor</option>
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label className="mb-1 text-sm font-medium text-gray-700">Descrição</label>
            <textarea
              className="min-h-[120px] px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.descricao ?? ""}
              onChange={(e) =>
                setForm(prev => ({ ...prev, descricao: e.target.value }))
              }
            />
          </div>
        </div>

        {/* COLUNA DIREITA – ENDEREÇOS E TELEFONES */}
        <div className="space-y-6">
          {/* ENDEREÇO */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Endereço</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input
                label="CEP"
                mask="00000-000"
                value={enderecos[0].cep}
                onBlur={async () => {
                  const cep = enderecos[0].cep;
                  if (!cep) return;
                  
                  const dados = await buscaCep(cep);
                  if (!dados) return;
                  
                  setForm(prev => ({
                    ...prev,
                    enderecos: [
                      {
                        ...enderecos[0],
                        logradouro: dados.logradouro || "",
                        bairro: dados.bairro || "",
                        cidade: dados.localidade || "",
                        estado: dados.uf || "",
                        cep: dados.cep || "",
                        complemento: enderecos[0].complemento || "",
                      }
                    ]
                  }));
                  
                }}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], cep: e.target.value }]
                  }))
                }
              />

              <Input
                label="Número"
                value={enderecos[0].numero}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], numero: e.target.value }]
                  }))
                }
              />

              <Input
                label="Complemento"
                value={enderecos[0].complemento}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], complemento: e.target.value }]
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <Input
                label="Logradouro"
                value={enderecos[0].logradouro}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], logradouro: e.target.value }]
                  }))
                }
              />
              <Input
                label="Bairro"
                value={enderecos[0].bairro}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], bairro: e.target.value }]
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <Input
                label="Cidade"
                value={enderecos[0].cidade}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], cidade: e.target.value }]
                  }))
                }
              />
              <Input
                label="Estado"
                value={enderecos[0].estado}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    enderecos: [{ ...enderecos[0], estado: e.target.value }]
                  }))
                }
              />
            </div>
          </div>

          {/* TELEFONES */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Telefones</h3>
            <div className="space-y-3">
              {telefones.map((telefone, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-end">
                  <div className="md:col-span-3">
                    <Input
                      label={index === 0 ? "Telefone" : undefined}
                      mask="(00) 00000-0000"
                      value={telefone.telefone}
                      onChange={(e) => {
                        const updated = [...telefones];
                        updated[index].telefone = e.target.value;
                        setForm(prev => ({ ...prev, telefones: updated }));
                      }}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Select
                      label={index === 0 ? "Tipo" : undefined}
                      value={telefone.tipo ?? ""}
                      options={[
                        { value: "FIXO", label: "Fixo" },
                        { value: "CELULAR", label: "Celular" },
                      ]}
                      onChange={(e) => {
                        const updated = [...telefones];
                        updated[index].tipo = e.target.value;
                        setForm(prev => ({ ...prev, telefones: updated }));
                      }}
                    />
                  </div>

                  {telefones.length > 1 && (
                    <button
                      type="button"
                      className="text-xs text-red-600 hover:underline"
                      onClick={() =>
                        setForm(prev => ({
                          ...prev,
                          telefones: prev.telefones.filter((_, i) => i !== index)
                        }))
                      }
                    >
                      Remover
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              className="mt-2 text-sm text-blue-600 hover:underline"
              onClick={() =>
                setForm(prev => ({
                  ...prev,
                  telefones: [...prev.telefones, { telefone: "", tipo: "" }]
                }))
              }
            >
              + Adicionar telefone
            </button>
          </div>
        </div>
      </div>

      {/* AÇÕES */}
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          className="px-4 py-2 rounded-md bg-gray-200 text-sm"
          onClick={onClose}
        >
          Cancelar
        </button>

        <LoadingButton
          loading={loading}
          onClick={async () => {
            const erro = validarFormulario(form);
            if (erro) {
              showToast(erro, "error");
              return;
            }

            setLoading(true);
            try {
              await onSubmit();
            } finally {
              setLoading(false);
            }
          }}
        >
          {isEditing ? "Atualizar" : "Criar"}
        </LoadingButton>
      </div>
    </Modal>
  );
}
