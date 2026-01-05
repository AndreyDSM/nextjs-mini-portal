"use client";

import { useState } from "react";
import { LicitacoesTab } from "@/src/components/modules/licitacoes/LicitacoesTab";
import { ContratosTab } from "@/src/components/modules/contratos/ContratosTab";

export default function LicitacoesContratosPublicPage() {
  const [aba, setAba] = useState<"licitacoes" | "contratos">("licitacoes");

  return (
    <section className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">
          Licitações e Contratos
        </h1>
        <p className="text-slate-500">
          Consulte licitações públicas e contratos firmados.
        </p>
      </header>

      {/* TABS */}
      <div className="flex gap-2 border-b">
        <button
          onClick={() => setAba("licitacoes")}
          className={`px-4 py-2 text-sm font-medium ${
            aba === "licitacoes"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500"
          }`}
        >
          Licitações
        </button>

        <button
          onClick={() => setAba("contratos")}
          className={`px-4 py-2 text-sm font-medium ${
            aba === "contratos"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500"
          }`}
        >
          Contratos
        </button>
      </div>

      {/* CONTEÚDO */}
      {aba === "licitacoes" && <LicitacoesTab />}
      {aba === "contratos" && <ContratosTab />}
    </section>
  );
}
