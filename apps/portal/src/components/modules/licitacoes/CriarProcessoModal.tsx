"use client";

import { useEffect, useState } from "react";
import { createProcessoAdmin } from "@/src/services/licitacoesAdmin";
import { listOrgaosAdmin } from "@/src/services/organizacional";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Input } from "@/src/components/ui/Input/input";
import { CurrencyInput } from "@/src/components/ui/Input/CurrencyInput";

type Orgao = {
  id: string;
  nome: string;
  sigla: string;
};

export function CriarProcessoModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { showToast } = useToast();

  const [orgaos, setOrgaos] = useState<Orgao[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    orgaoId: "",
    orgaoNome: "",
    orgaoCnpj: "",

    numeroProcesso: "",
    ano: new Date().getFullYear(),

    objeto: "",

    modalidade: "PREGAO",
    criterioJulgamento: "MENOR_PRECO",

    valorEstimado: 0,
    dataAbertura: "",
  });

  // 🔹 Carregar órgãos
  useEffect(() => {
    async function carregar() {
      const resp = await listOrgaosAdmin({ limit: 50 });
      if (resp?.sucesso) {
        setOrgaos(resp.data);
      }
    }
    carregar();
  }, []);

  function selecionarOrgao(id: string) {
    const orgao = orgaos.find((o) => o.id === id);
    if (!orgao) return;

    setForm((prev) => ({
      ...prev,
      orgaoId: orgao.id,
      orgaoNome: orgao.nome,

    }));
  }

  async function salvar() {
    if (!form.orgaoId || !form.numeroProcesso || !form.objeto) {
      showToast("Preencha os campos obrigatórios.", "error");
      return;
    }

    if (!form.valorEstimado || form.valorEstimado <= 0) {
      showToast("O valor estimado deve ser maior que zero.", "error");
      return;
    }

    const dataAbertura = new Date(form.dataAbertura);
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);
    dataAbertura.setHours(0, 0, 0, 0);

    if (dataAbertura > hoje) {
      showToast(
        "A data de abertura não pode ser posterior à data atual.",
        "error"
      );
      return;
    }

    const inicioAno = new Date(form.ano, 0, 1);

    if (dataAbertura < inicioAno) {
      showToast(
        `A data de abertura deve estar dentro do ano ${form.ano}.`,
        "error"
      );
      return;
    }


    setLoading(true);

    const payload = {
      ...form,
      dataAbertura: dataAbertura.toISOString(),
    };

    const resp = await createProcessoAdmin(payload);

    setLoading(false);

    if (resp.sucesso) {
      showToast("Licitação criada com sucesso", "success");
      onSuccess();
      onClose();
    } else {
      showToast(resp.erro || "Erro ao criar licitação", "error");
    }
  }


  return (
    <>
      <h2 className="text-lg font-semibold mb-6">Nova Licitação</h2>

      {/* 🔥 GRID IGUAL AO OrgaoModal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ÓRGÃO */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Órgão Responsável *
          </label>
          <select
            className="h-10 px-3 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.orgaoId}
            onChange={(e) => selecionarOrgao(e.target.value)}
          >
            <option value="">Selecione</option>
            {orgaos.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome} ({o.sigla})
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Número do Processo *"
          placeholder="012/2025"
          value={form.numeroProcesso}
          onChange={(e) =>
            setForm({ ...form, numeroProcesso: e.target.value })
          }
        />


        <Input
          label="Ano *"
          type="number"
          value={form.ano}
          onChange={(e) =>
            setForm({ ...form, ano: Number(e.target.value) })
          }
        />

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Modalidade *
          </label>
          <select
            className="h-10 px-3 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.modalidade}
            onChange={(e) =>
              setForm({ ...form, modalidade: e.target.value })
            }
          >
            <option value="PREGAO">Pregão</option>
            <option value="CONCORRENCIA">Concorrência</option>
            <option value="DISPENSA">Dispensa</option>
            <option value="INEXIGIBILIDADE">Inexigibilidade</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Critério de Julgamento *
          </label>
          <select
            className="h-10 px-3 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.criterioJulgamento}
            onChange={(e) =>
              setForm({ ...form, criterioJulgamento: e.target.value })
            }
          >
            <option value="MENOR_PRECO">Menor Preço</option>
            <option value="MAIOR_DESCONTO">Maior Desconto</option>
            <option value="TECNICA_E_PRECO">Técnica e Preço</option>
          </select>
        </div>

        <CurrencyInput
          label="Valor Estimado (R$)"
          value={form.valorEstimado}
          onChange={(value) =>
            setForm({ ...form, valorEstimado: value })
          }
        />


        <Input
          label="Data de Abertura *"
          type="date"
          min={`${form.ano}-01-01`}
          max={new Date().toISOString().split("T")[0]}
          value={form.dataAbertura}
          onChange={(e) =>
            setForm({ ...form, dataAbertura: e.target.value })
          }
        />



        {/* OBJETO — ocupa as duas colunas */}
        <div className="md:col-span-2">
          <Input
            label="Objeto da Licitação *"
            placeholder="Descrição detalhada do objeto"
            value={form.objeto}
            onChange={(e) =>
              setForm({ ...form, objeto: e.target.value })
            }
          />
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

        <button
          className="btn-primary"
          onClick={salvar}
          disabled={loading}
        >
          {loading ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </>
  );
}
