"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button/Button";

export default function AlmoxarifadoAlmoxarifeView() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <h1 className="title">Almoxarifado</h1>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => router.push("/dashboard/almoxarifado/estoque")}>
          Estoque
        </Button>

        <Button onClick={() => router.push("/dashboard/almoxarifado/movimentos")}>
          Movimentações
        </Button>

        <Button onClick={() => router.push("/dashboard/almoxarifado/requisicoes")}>
          Requisições
        </Button>
      </div>
    </div>
  );
}
