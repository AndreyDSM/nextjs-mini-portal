"use client";

import { useEffect, useState } from "react";
import { Input } from "@/src/components/ui/Input/input";
import { Button } from "@/src/components/ui/Button/Button";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { LicitacoesTable } from "./LicitacoesTable";
import { listPublicLicitacoes } from "@/src/services/licitacoesPublic";
import { LicitacaoPublic } from "@/src/types/licitacao";
import { Select } from "@/src/components/ui/Input/select";

export function LicitacoesTab() {
  const [data, setData] = useState<LicitacaoPublic[]>([]);
  const [loading, setLoading] = useState(false);

  // =====================
  // FILTROS
  // =====================
  const [ano, setAno] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [orgao, setOrgao] = useState("");
  const [objeto, setObjeto] = useState("");
  const [status, setStatus] = useState("");

  // =====================
  // PAGINAÇÃO
  // =====================
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function buscar(p = 1) {
    setLoading(true);

    const res = await listPublicLicitacoes({
      pagina: p,
      limite: limit,
      ano: ano || undefined,
      modalidade: modalidade || undefined,
      orgao: orgao || undefined,
      objeto: objeto || undefined,
      status: status || undefined,
    });

    setLoading(false);

    if (res?.sucesso) {
      setData(res.data);
      setTotalPages(res.totalPages);
      setPage(p);
    } else {
      setData([]);
      setTotalPages(1);
    }
  }

  useEffect(() => {
    buscar(1);
  }, []);

  return (
    <div className="space-y-4">
      {/* =====================
          FILTROS
      ===================== */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Input
          label="Ano"
          inputMode="numeric"
          maxLength={4}
          placeholder="Ex: 2025"
          value={ano}
          onChange={(e) =>
            setAno(e.currentTarget.value.replace(/\D/g, ""))
          }
        />

        <Select
          label="Modalidade"
          value={modalidade}
          onChange={(e) => setModalidade(e.target.value)}
          options={[
            { value: "", label: "Todas" },
            { value: "PREGAO", label: "Pregão" },
            { value: "CONCORRENCIA", label: "Concorrência" },
            { value: "DISPENSA", label: "Dispensa" },
            { value: "INEXIGIBILIDADE", label: "Inexigibilidade" },
          ]}
        />

        <Input
          label="Órgão"
          placeholder="Ex: Secretaria de Educação"
          value={orgao}
          onChange={(e) => setOrgao(e.currentTarget.value)}
        />

        <Input
          label="Objeto"
          placeholder="Ex: material didático"
          value={objeto}
          onChange={(e) => setObjeto(e.currentTarget.value)}
        />

        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[
            { value: "", label: "Todos" },
            { value: "PUBLICADO", label: "Publicado" },
            { value: "EM_ANDAMENTO", label: "Em andamento" },
            { value: "HOMOLOGADO", label: "Homologado" },
          ]}
        />
      </div>

      <div className="flex justify-end">
        <Button className="btn-primary" onClick={() => buscar(1)}>
          Buscar
        </Button>
      </div>

      {/* =====================
          TABELA
      ===================== */}
      <LicitacoesTable data={data} loading={loading} />

      {/* =====================
          PAGINAÇÃO
      ===================== */}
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
