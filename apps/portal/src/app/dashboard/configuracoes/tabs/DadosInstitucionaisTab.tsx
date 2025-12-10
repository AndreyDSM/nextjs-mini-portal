"use client";

import { useEffect, useState } from "react";
import {
  saveFaleConosco,
  getFaleConosco,
  saveEndereco,
  getEndereco,
} from "@/src/services/configs";
import { buscaCep } from "@/src/services/cep";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { Input } from "@/src/components/ui/Input/input";

export default function DadosInstitucionaisTab() {
  const { showToast } = useToast();

  const [isEditFaleConosco, setIsEditFaleConosco] = useState(false);
  const [isEditEndereco, setIsEditEndereco] = useState(false);

  /* ENDEREÇO */
  const [endereco, setEndereco] = useState({
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
    cep: "",
  });

  async function handleCepBlur() {
    const cepDigits = endereco.cep.replace(/\D/g, "");

    if (cepDigits.length !== 8) {
      return showToast("CEP inválido.", "error");
    }

    const data = await buscaCep(cepDigits);
    if (!data) return showToast("CEP não encontrado.", "error");

    setEndereco((prev) => ({
      ...prev,
      logradouro: data.logradouro || prev.logradouro,
      bairro: data.bairro || prev.bairro,
      cidade: data.localidade || prev.cidade,
      estado: data.uf || prev.estado,
    }));

    showToast("Endereço preenchido automaticamente!", "success");
  }

  /* FALE CONOSCO */
  const [email, setEmail] = useState("");
  const [horario, setHorario] = useState("");
  const [telefones, setTelefones] = useState([{ numero: "", tipo: "CELULAR" }]);

  function addTelefone() {
    setTelefones([...telefones, { numero: "", tipo: "CELULAR" }]);
  }

  function updateTelefone(
    index: number,
    field: "numero" | "tipo",
    value: string
  ) {
    const updated = [...telefones];
    updated[index][field] = value;
    setTelefones(updated);
  }


  function removeTelefone(index: number) {
    setTelefones(telefones.filter((_, i) => i !== index));
  }

  /* LOAD DATA */
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const fc = await getFaleConosco();
    const end = await getEndereco();

    // ---------- FALE CONOSCO ----------
    if (fc?.config) {
      setIsEditFaleConosco(true);
      setEmail(fc.config.email ?? "");
      setHorario(fc.config.horarioAtendimento ?? "");
      setTelefones(fc.config.telefones?.length ? fc.config.telefones : [{ numero: "", tipo: "CELULAR" }]);
    }

    // ---------- ENDEREÇO ----------
    if (end?.endereco) {
      setIsEditEndereco(true);
      setEndereco(end.endereco);
    }
  }

  async function salvar() {
    try {
      // -------------------------
      // 🔍 VALIDAÇÕES DO FORM
      // -------------------------

      if (!email.includes("@"))
        return showToast("E-mail inválido.", "error");

      if (
        !endereco.cep ||
        !endereco.logradouro ||
        !endereco.bairro ||
        !endereco.cidade ||
        !endereco.estado ||
        !endereco.numero
      ) {
        return showToast("Preencha todos os campos obrigatórios do endereço.", "error");
      }

      if (telefones.length === 0 || telefones.some(t => !t.numero)) {
        return showToast("Informe ao menos um telefone válido.", "error");
      }

      // -------------------------
      // 🟦 PRIMEIRO: SALVAR ENDEREÇO
      // -------------------------

      const resEndereco = await saveEndereco(endereco, isEditEndereco);

      if (!resEndereco?.sucesso) {
        return showToast(resEndereco?.erro || "Erro ao salvar endereço.", "error");
      }

      // -------------------------
      // 🟩 SEGUNDO: SALVAR FALE CONOSCO
      // -------------------------

      const resFale = await saveFaleConosco(
        {
          email,
          horarioAtendimento: horario,
          telefones,
        },
        isEditFaleConosco
      );

      if (!resFale?.sucesso) {
        return showToast(resFale?.erro || "Erro ao salvar Fale Conosco.", "error");
      }

      // -------------------------
      // 🎉 SUCESSO GERAL
      // -------------------------

      showToast("Configurações salvas com sucesso!", "success");

      // Apenas limpa se for cadastro novo
      if (!isEditEndereco && !isEditFaleConosco) {
        setEndereco({
          logradouro: "",
          numero: "",
          complemento: "",
          bairro: "",
          cidade: "",
          estado: "",
          cep: "",
        });

        setEmail("");
        setHorario("");
        setTelefones([{ numero: "", tipo: "CELULAR" }]);
      }

    } catch {
      showToast("Erro inesperado.", "error");
    }
  }


  /* RENDER */
  return (
    <div className="space-y-10">

      {/* ENDEREÇO */}
      <section className="section-card">
        <h2 className="section-title">Endereço do Órgão</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* CEP */}
          <Input
            label="CEP"
            mask="00000-000"
            value={endereco.cep}
            className="w-full"
            onChange={(e) => setEndereco({ ...endereco, cep: e.target.value })}
            onBlur={handleCepBlur}
          />

          {/* Logradouro */}
          <Input
            label="Logradouro *"
            value={endereco.logradouro}
            className="md:col-span-2"
            onChange={(e) => setEndereco({ ...endereco, logradouro: e.target.value })}
          />

          {/* Número */}
          <Input
            label="Número"
            value={endereco.numero}
            onChange={(e) => setEndereco({ ...endereco, numero: e.target.value })}
          />

          {/* Complemento */}
          <Input
            label="Complemento"
            value={endereco.complemento}
            onChange={(e) =>
              setEndereco({ ...endereco, complemento: e.target.value })
            }
          />

          {/* Bairro */}
          <Input
            label="Bairro *"
            value={endereco.bairro}
            onChange={(e) =>
              setEndereco({ ...endereco, bairro: e.target.value })
            }
          />

          {/* Cidade */}
          <Input
            label="Cidade *"
            value={endereco.cidade}
            onChange={(e) =>
              setEndereco({ ...endereco, cidade: e.target.value })
            }
          />

          {/* UF */}
          <Input
            label="UF *"
            value={endereco.estado}
            maxLength={2}
            onChange={(e) =>
              setEndereco({
                ...endereco,
                estado: e.target.value.toUpperCase().replace(/[^A-Za-z]/g, "")
              })
            }
          />

        </div>
      </section>

      {/* FALE CONOSCO */}
      <section className="section-card">
        <h2 className="section-title">Informações de Contato</h2>

        <Input
          label="E-mail *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Horário de Atendimento"
          value={horario}
          onChange={(e) => setHorario(e.target.value)}
        />

        <h3 className="font-medium mb-3">Telefones *</h3>

        <div className="space-y-4">
          {telefones.map((t, i) => (
            <div key={i} className="flex gap-4 items-end">

              {/* Telefone – aumenta a largura */}
              <Input
                label="Número"
                mask="(00) 00000-0000"
                value={t.numero}
                className="flex-[2]"   // Aumenta o espaço do telefone
                onChange={(e) => updateTelefone(i, "numero", e.target.value)}
              />

              {/* Tipo – reduz a largura */}
              <div className="flex flex-col flex-[1]">
                <label className="label-default mb-1">Tipo</label>
                <select
                  className="input-default h-10"
                  value={t.tipo}
                  onChange={(e) => updateTelefone(i, "tipo", e.target.value)}
                >
                  <option value="CELULAR">Celular</option>
                  <option value="FIXO">Fixo</option>
                </select>
              </div>

              {/* Botão remover */}
              {i > 0 && (
                <button
                  type="button"
                  className="btn-danger h-10"
                  onClick={() => removeTelefone(i)}
                >
                  Remover
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addTelefone} className="btn-secondary">
            + Adicionar Telefone
          </button>
        </div>

      </section>

      {/* SALVAR */}
      <div className="flex justify-end">
        <button onClick={salvar} className="btn-primary">
          Salvar Configurações
        </button>
      </div>
    </div>
  );
}
