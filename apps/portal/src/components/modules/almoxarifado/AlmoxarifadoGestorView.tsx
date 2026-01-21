"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button/Button";
import { Table, type TableColumn } from "@/components/ui/Table";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useToast } from "@ui/toast";

export default function AlmoxarifadoGestorView() {
  const { showToast } = useToast();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [resumo, setResumo] = useState<any>(null);
  const [movimentos, setMovimentos] = useState<any[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function load() {
      try {
        const [r1, r2] = await Promise.all([
          fetch("/api/almoxarifado/admin/resumo", { credentials: "include" }),
          fetch(`/api/almoxarifado/admin/movimentos?page=${page}&limit=5`, {
            credentials: "include",
          }),
        ]);

        const resumoData = await r1.json();
        const movData = await r2.json();

        setResumo(resumoData.resumo);
        setMovimentos(movData.data ?? []);
      } catch {
        showToast("Erro ao carregar dados do almoxarifado", "error");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [page]);

  if (loading) return <p>Carregando...</p>;

  return (
    <div className="space-y-8">
      <h1 className="title">Almoxarifado</h1>

      {/* Navegação */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => router.push("/dashboard/almoxarifado/categorias")}>
          Categorias
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/itens")}>
          Itens
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/locais")}>
          Locais
        </Button>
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

      {/* Cards resumo */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card">Itens: {resumo?.itens?.total ?? 0}</div>
        <div className="card">Crítico: {resumo?.itens?.estoqueCritico ?? 0}</div>
        <div className="card">
          Pendentes: {resumo?.requisicoes?.pendentes ?? 0}
        </div>
      </div>

      {/* Movimentos */}
      <Table
        columns={[
          { header: "Item", render: (m) => m.item?.nome },
          { header: "Qtd", render: (m) => m.quantidade },
        ]}
        data={movimentos}
        rowKey={(m) => m.id}
      />

      <Pagination
        pagina={page}
        totalPaginas={5}
        limite={5}
        onPageChange={setPage}
        onLimitChange={() => {}}
      />
    </div>
  );
}
