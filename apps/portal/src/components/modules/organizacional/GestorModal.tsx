"use client";

import { Modal } from "@/src/components/ui/Modal/Modal";

type GestorPublic = {
  nome: string;
  cargo: string;
  email?: string | null;
  telefone?: string | null;
  inicioGestao?: string | null;
  fimGestao?: string | null;
  fotoUrl?: string | null;
  endereco?: string | null;
};

interface GestorModalProps {
  open: boolean;
  gestor: GestorPublic | null;
  onClose: () => void;
}

export function GestorModal({
  open,
  gestor,
  onClose,
}: GestorModalProps) {
  if (!gestor) return null;

  const foto = gestor.fotoUrl || "/default-user.svg";

  return (
    <Modal open={open} onClose={onClose} width="720px">
      <div className="flex flex-col gap-6">

        {/* TÍTULO */}
        <h2 className="text-xl font-semibold">
          Gestor Atual
        </h2>

        {/* CONTEÚDO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* COLUNA ESQUERDA – FOTO */}
          <div className="flex flex-col items-center text-center">
            <img
              src={foto}
              alt="Foto do gestor"
              className="w-36 h-36 rounded-full object-cover border shadow"
            />

            <h3 className="mt-3 font-semibold text-lg">
              {gestor.nome}
            </h3>

            <p className="text-sm text-gray-600">
              {gestor.cargo}
            </p>
          </div>

          {/* COLUNA DIREITA – DADOS */}
          <div className="md:col-span-2 space-y-3 text-sm">

            {gestor.email && (
              <div className="flex items-center gap-3">
                <img
                  src="/icons/email.svg"
                  alt="Email"
                  className="w-5 h-5 opacity-70"
                />
                <span>{gestor.email}</span>
              </div>
            )}

            {gestor.telefone && (
              <div className="flex items-center gap-3">
                <img
                  src="/icons/phone.svg"
                  alt="Telefone"
                  className="w-5 h-5 opacity-70"
                />
                <span>{gestor.telefone}</span>
              </div>
            )}

            {(gestor.inicioGestao || gestor.fimGestao) && (
              <div className="flex items-center gap-3">
                <img
                  src="/icons/calendar.svg"
                  alt="Período da gestão"
                  className="w-5 h-5 opacity-70"
                />
                <span>
                  {gestor.inicioGestao
                    ? new Date(gestor.inicioGestao).toLocaleDateString()
                    : "—"}
                  {" "}até{" "}
                  {gestor.fimGestao
                    ? new Date(gestor.fimGestao).toLocaleDateString()
                    : "Atual"}
                </span>
              </div>
            )}

            {gestor.endereco && (
              <div className="flex items-center gap-3">
                <img
                  src="/icons/location.svg"
                  alt="Endereço"
                  className="w-5 h-5 opacity-70"
                />
                <span>{gestor.endereco}</span>
              </div>
            )}
          </div>
        </div>

        {/* AÇÕES */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </Modal>
  );
}
