"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { Input } from "@/src/components/ui/Input/input";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";

import {
  listParticipantesAdmin,
  createParticipanteAdmin,
  habilitarParticipanteAdmin,
  inabilitarParticipanteAdmin,
} from "@/src/services/licitacoesAdmin";

export function ParticipantesModal({
  processo,
  onClose,
}: {
  processo: any;
  onClose: () => void;
}) {
  const { showToast } = useToast();
  const [participantes, setParticipantes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [inabilitando, setInabilitando] = useState<any | null>(null);
  const [motivo, setMotivo] = useState("");




  const [form, setForm] = useState({
    razaoSocial: "",
    documento: "",
    email: "",
    telefone: "",
  });

  const documentoMask =
    form.documento.replace(/\D/g, "").length > 11
      ? "00.000.000/0000-00"
      : "000.000.000-00";

  /** 🔥 Máscara telefone */
  const telefoneMask = "(00) 00000-0000";

  async function confirmarInabilitacao() {
    if (!inabilitando) return;

    if (!motivo.trim()) {
      showToast("Informe o motivo da inabilitação", "error");
      return;
    }

    const res = await inabilitarParticipanteAdmin(
      inabilitando.id,
      motivo
    );

    if (res.sucesso) {
      showToast("Participante inabilitado", "success");
      setInabilitando(null);
      setMotivo("");
      carregar();
    } else {
      showToast(res.erro, "error");
    }
  }


  async function carregar() {
    const res = await listParticipantesAdmin(processo.id);
    if (res.sucesso) setParticipantes(res.data);
  }

  useEffect(() => {
    carregar();
  }, []);

  async function criar() {
    if (!form.razaoSocial || !form.documento) {
      showToast("Razão social e documento são obrigatórios", "error");
      return;
    }

    setLoading(true);

    const res = await createParticipanteAdmin(processo.id, {
      razaoSocial: form.razaoSocial,
      documento: form.documento.replace(/\D/g, ""),
      email: form.email || null,
      telefone: form.telefone.replace(/\D/g, "") || null,
    });

    setLoading(false);

    if (res.sucesso) {
      showToast("Participante cadastrado", "success");
      setForm({
        razaoSocial: "",
        documento: "",
        email: "",
        telefone: "",
      });
      carregar();
    } else {
      showToast(res.erro, "error");
    }
  }


  async function habilitar(p: any, value: boolean) {
    const res = await habilitarParticipanteAdmin(
      processo.id,
      p.id,
      value
    );

    if (res.sucesso) {
      showToast("Situação atualizada", "success");
      carregar();
    } else {
      showToast(res.erro, "error");
    }
  }

  return (
    <div className="w-full max-w-4xl">
      <h2 className="text-lg font-semibold mb-4">
        Participantes do Processo
      </h2>

      {/* FORM */}
      <div className="section-card mb-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input
          label="Razão Social / Nome"
          value={form.razaoSocial}
          onChange={(e) =>
            setForm({ ...form, razaoSocial: e.target.value })
          }
        />

        <Input
          label="CNPJ / CPF"
          mask={[
            { mask: "000.000.000-00" },
            { mask: "00.000.000/0000-00" },
          ]}
          value={form.documento}
          onChange={(e) =>
            setForm({ ...form, documento: e.target.value })
          }
        />


        <Input
          label="E-mail"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* 🔥 TELEFONE COM MÁSCARA */}
        <Input
          label="Telefone"
          mask={telefoneMask}
          value={form.telefone}
          onChange={(e) =>
            setForm({ ...form, telefone: e.target.value })
          }
        />

        <div className="md:col-span-2 flex justify-end">
          <Button onClick={criar} disabled={loading}>
            Adicionar participante
          </Button>
        </div>
      </div>

      {/* LISTAGEM */}
      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>CNPJ / CPF</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {participantes.map((p) => (
            <tr key={p.id}>
              <td>{p.razaoSocial}</td>
              <td>{p.documento}</td>
              <td>
                {p.habilitado === null
                  ? "Não avaliado"
                  : p.habilitado
                    ? "Habilitado"
                    : "Inabilitado"}
              </td>
              <td className="flex gap-2">
                <Button
                  onClick={() => habilitar(p, true)}
                  disabled={p.habilitado === true}
                >
                  Habilitar
                </Button>
                <Button
                  className="btn-danger"
                  onClick={() => setInabilitando(p)}
                  disabled={p.habilitado === false}
                >
                  Inabilitar
                </Button>


              </td>
            </tr>
          ))}
        </tbody>
      </table>



      {inabilitando && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-3">
              Inabilitar participante
            </h3>

            <p className="text-sm text-gray-600 mb-3">
              Informe o motivo da inabilitação de
              <b> {inabilitando.razaoSocial}</b>
            </p>

            <Input
              label="Motivo"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
            />

            <div className="flex justify-end gap-2 mt-4">
              <Button
                className="btn-secondary"
                onClick={() => {
                  setInabilitando(null);
                  setMotivo("");
                }}
              >
                Cancelar
              </Button>

              <Button className="btn-danger" onClick={confirmarInabilitacao}>
                Confirmar inabilitação
              </Button>
            </div>
          </div>
        </div>
      )}


      <div className="mt-6 flex justify-end">
        <Button className="btn-secondary" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  );
}
