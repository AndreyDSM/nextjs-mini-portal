"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button/Button";

export default function AlmoxarifadoSolicitanteView() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="title">Minhas Requisições</h1>
        <p className="text-slate-500">
          Solicite materiais e acompanhe o status
        </p>
      </div>

      <Button
        className="btn-primary"
        onClick={() =>
          router.push("/dashboard/almoxarifado/requisicoes")
        }
      >
        Nova Requisição
      </Button>
    </div>
  );
}
