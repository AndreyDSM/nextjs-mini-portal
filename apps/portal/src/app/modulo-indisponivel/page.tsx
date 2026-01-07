"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function ModuloIndisponivelPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md text-center bg-white rounded-xl shadow p-8">
        <h1 className="text-xl font-semibold text-slate-800">
          Módulo indisponível
        </h1>

        <p className="mt-4 text-slate-600 text-sm">
          Este conteúdo ainda não está disponível neste portal.
        </p>

        <p className="mt-2 text-slate-500 text-sm">
          Caso precise dessas informações, entre em contato com o órgão
          responsável.
        </p>

        <div className="mt-6 flex justify-center">
          <Button
            onClick={() => router.push("/")}
          >
            Voltar para a página inicial
          </Button>
        </div>
      </div>
    </main>
  );
}
