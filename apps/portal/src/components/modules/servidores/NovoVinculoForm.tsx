"use client";

import { Modal } from "@/src/components/ui/Modal/Modal";
import { Input } from "@/src/components/ui/Input/input";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { criarVinculoAdmin } from "@/src/services/servidoresRemuneracao";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import { useEffect, useState } from "react";
import { TIPOS_VINCULO } from "./tiposVinculo";
import { listOrgaosAdmin } from "@/src/services/organizacional";
import { listCargosAdmin } from "@/src/services/cargo";
import type { Cargo, Orgao } from "@brportais/prisma";
import { Select } from "@/src/components/ui/Input/select";


interface NovoVinculoFormProps {
  open: boolean;
  servidorId: string;
  onClose: () => void;
  onSaved: () => Promise<void> | void;
}




export default function NovoVinculoForm({
  open,
  servidorId,
  onClose,
  onSaved,
}: NovoVinculoFormProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [orgaos, setOrgaos] = useState<Orgao[]>([]);
  const [cargos, setCargos] = useState<Cargo[]>([]);


  const [form, setForm] = useState({
    orgaoId: "",
    cargoId: "",
    tipoVinculo: "",
    inicio: "",
    cargaHoraria: "",
  });

  async function carregarOrgaos() {
    try {
      const res = await listOrgaosAdmin();
  
      if (!res?.data) {
        throw new Error("Resposta inválida");
      }
  
      setOrgaos(res.data);
    } catch (err) {
      console.error(err);
      showToast("Erro ao carregar órgãos", "error");
    }
  }
  

  const orgaoOptions = orgaos.map((o) => ({
    value: o.id,
    label: o.nome,
  }));

  const cargoOptions = cargos.map((c) => ({
    value: c.id,
    label: c.nome,
  }));

  useEffect(() => {
    if (!open) return;
  
    carregarOrgaos();
    setCargos([]);
    setForm({
      orgaoId: "",
      cargoId: "",
      tipoVinculo: "",
      inicio: "",
      cargaHoraria: "",
    });
  }, [open]);
  

  useEffect(() => {
    if (!form.tipoVinculo) return;
    buscarCargos();
  }, [form.tipoVinculo]);

  async function buscarCargos(search = "") {
    try {
      const res = await listCargosAdmin({
        search,
        ativo: true,
      });
  
      setCargos(res.data || []);
    } catch {
      showToast("Erro ao carregar cargos", "error");
    }
  }
  
  

  async function handleSubmit() {
    if (!form.orgaoId || !form.cargoId || !form.inicio) {
      showToast("Preencha todos os campos obrigatórios", "error");
      return;
    }

    setLoading(true);
    try {
      await criarVinculoAdmin(servidorId, {
        orgaoId: form.orgaoId,
        cargoId: form.cargoId,
        tipoVinculo: form.tipoVinculo,
        inicio: form.inicio,
        cargaHoraria: form.cargaHoraria
          ? Number(form.cargaHoraria)
          : undefined,
      });

      showToast("Vínculo criado com sucesso", "success");
      onClose();
      await onSaved();
    } catch {
      showToast("Erro ao criar vínculo", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} width="720px">
      <h2 className="text-lg font-semibold mb-4">Novo vínculo</h2>

      <div className="grid grid-cols-2 gap-4">
        {/* Tipo */}
        <Select
          label="Tipo de vínculo"
          value={form.tipoVinculo}
          options={TIPOS_VINCULO}
          onChange={(e) =>
            setForm({
              ...form,
              tipoVinculo: e.target.value,
              cargoId: "",
            })
          }
        />


        {/* Órgão */}
        <Select
          label="Órgão"
          value={form.orgaoId}
          options={orgaoOptions}
          onChange={(e) =>
            setForm({ ...form, orgaoId: e.target.value })
          }
        />


        {/* Cargo */}
        <Select
          label="Cargo"
          value={form.cargoId}
          disabled={!form.tipoVinculo}
          options={cargoOptions}
          onFocus={() => buscarCargos()}
          onChange={(e) =>
            setForm({ ...form, cargoId: e.target.value })
          }
        />


        <Input
          label="Início"
          type="date"
          value={form.inicio}
          onChange={(e) =>
            setForm({ ...form, inicio: e.target.value })
          }
        />

        <Input
          label="Carga horária semanal"
          type="number"
          placeholder="Ex: 40"
          value={form.cargaHoraria}
          onChange={(e) =>
            setForm({ ...form, cargaHoraria: e.target.value })
          }
        />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <button className="btn-cancel" onClick={onClose}>
          Cancelar
        </button>
        <LoadingButton
          loading={loading}
          className="btn-primary"
          onClick={handleSubmit}
        >
          Salvar vínculo
        </LoadingButton>
      </div>
    </Modal>
  );
}
