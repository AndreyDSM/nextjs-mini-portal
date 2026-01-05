"use client";

import { useEffect, useState } from "react";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { ContratosTable } from "./ContratosTable";
import { listPublicContratos } from "@/src/services/contratosPublic";

export function ContratosTab() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function buscar(p = 1) {
    setLoading(true);

    const res = await listPublicContratos({
      pagina: p,
      limite: limit,
    });

    setLoading(false);

    if (res.sucesso) {
      setData(res.data);
      setTotalPages(res.totalPages);
      setPage(p);
    }
  }

  useEffect(() => {
    buscar(1);
  }, []);

  return (
    <div className="space-y-4">
      <ContratosTable data={data} loading={loading} />

      <Pagination
        pagina={page}
        totalPaginas={totalPages}
        limite={limit}
        onPageChange={setPage}
        onLimitChange={(l) => {
          setLimit(l);
          setPage(1);
        }}
      />
    </div>
  );
}
