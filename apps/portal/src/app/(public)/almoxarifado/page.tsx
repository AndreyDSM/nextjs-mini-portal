"use client";

import { useEffect, useState } from "react";

import { Table, TableColumn } from "@/components/ui/Table/Table";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/input";
import { Pagination } from "@/components/ui/Pagination/Pagination";

import {
  getPublicAlmoxarifadoItens,
  getPublicMovimentacoes,
  getPublicRequisicoes,
  downloadPublicMovimentacoesCSV,
  AlmoxarifadoItemPublic,
  AlmoxarifadoMovimentacaoPublic,
  AlmoxarifadoRequisicaoPublic,
} from "@/services/almoxarifadoPublic";

type Aba = "itens" | "movimentacoes" | "requisicoes";

export default function AlmoxarifadoPublicPage() {
  const [aba, setAba] = useState<Aba>("itens");
  const [loading, setLoading] = useState(false);

  /* ======================================================
     FILTROS – ITENS
  ====================================================== */
  const [searchItem, setSearchItem] = useState("");
  const [categoriaNome, setCategoriaNome] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [localIdItem, setLocalIdItem] = useState("");
  const [comEstoque, setComEstoque] = useState(false);
  const [semEstoque, setSemEstoque] = useState(false);
  const [orderItens, setOrderItens] = useState("nome");

  const [paginaItens, setPaginaItens] = useState(1);
  const [totalPaginasItens, setTotalPaginasItens] = useState(1);
  const [itens, setItens] = useState<AlmoxarifadoItemPublic[]>([]);

  /* ======================================================
     FILTROS – MOVIMENTAÇÕES
  ====================================================== */
  const [itemNomeMov, setItemNomeMov] = useState("");
  const [itemIdMov, setItemIdMov] = useState("");
  const [localIdMov, setLocalIdMov] = useState("");
  const [tipoMov, setTipoMov] = useState("");
  const [dataInicioMov, setDataInicioMov] = useState("");
  const [dataFimMov, setDataFimMov] = useState("");

  const [paginaMov, setPaginaMov] = useState(1);
  const [totalPaginasMov, setTotalPaginasMov] = useState(1);
  const [movimentacoes, setMovimentacoes] =
    useState<AlmoxarifadoMovimentacaoPublic[]>([]);

  /* ======================================================
     FILTROS – REQUISIÇÕES
  ====================================================== */
  const [itemNomeReq, setItemNomeReq] = useState("");
  const [orgaoIdReq, setOrgaoIdReq] = useState("");
  const [statusReq, setStatusReq] = useState("");
  const [dataInicioReq, setDataInicioReq] = useState("");
  const [dataFimReq, setDataFimReq] = useState("");

  const [paginaReq, setPaginaReq] = useState(1);
  const [totalPaginasReq, setTotalPaginasReq] = useState(1);
  const [requisicoes, setRequisicoes] =
    useState<AlmoxarifadoRequisicaoPublic[]>([]);

  /* ======================================================
     LOADERS
  ====================================================== */
  async function carregarItens() {
    setLoading(true);
    try {
      const res = await getPublicAlmoxarifadoItens({
        pagina: paginaItens,
        search: searchItem,
        categoriaNome,
        categoriaId,
        localId: localIdItem,
        comEstoque,
        semEstoque,
        order: orderItens,
      });

      if (res?.sucesso) {
        setItens(res.itens);
        setTotalPaginasItens(res.pagination.totalPaginas);
      }
    } finally {
      setLoading(false);
    }
  }

  async function carregarMovimentacoes() {
    setLoading(true);
    try {
      const res = await getPublicMovimentacoes({
        pagina: paginaMov,
        itemNome: itemNomeMov,
        itemId: itemIdMov,
        localId: localIdMov,
        tipo: tipoMov,
        dataInicio: dataInicioMov,
        dataFim: dataFimMov,
      });

      if (res?.sucesso) {
        setMovimentacoes(res.movimentacoes);
        setTotalPaginasMov(res.pagination.totalPaginas);
      }
    } finally {
      setLoading(false);
    }
  }

  async function carregarRequisicoes() {
    setLoading(true);
    try {
      const res = await getPublicRequisicoes({
        pagina: paginaReq,
        itemNome: itemNomeReq,
        orgaoId: orgaoIdReq,
        status: statusReq,
        dataInicio: dataInicioReq,
        dataFim: dataFimReq,
      });

      if (res?.sucesso) {
        setRequisicoes(res.requisicoes);
        setTotalPaginasReq(res.pagination.totalPaginas);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (aba === "itens") carregarItens();
    if (aba === "movimentacoes") carregarMovimentacoes();
    if (aba === "requisicoes") carregarRequisicoes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aba, paginaItens, paginaMov, paginaReq]);

  /* ======================================================
     COLUNAS
  ====================================================== */

  const colunasItens: TableColumn<AlmoxarifadoItemPublic>[] = [
    { header: "Item", render: (row) => row.nome },
    { header: "Código", render: (row) => row.codigo || "—" },
    { header: "Categoria", render: (row) => row.categoria?.nome || "—" },
    {
      header: "Estoque",
      render: (row) =>
        row.estoques.length === 0
          ? "Sem estoque"
          : row.estoques
              .map(
                (e) =>
                  `${e.local.nome}: ${e.quantidade} ${row.unidadeMedida}`
              )
              .join(" | "),
    },
  ];

  const colunasMov: TableColumn<AlmoxarifadoMovimentacaoPublic>[] = [
    {
      header: "Data",
      render: (row) =>
        new Date(row.dataMovimento).toLocaleDateString(),
    },
    { header: "Tipo", render: (row) => row.tipo },
    { header: "Item", render: (row) => row.item.nome },
    { header: "Quantidade", render: (row) => row.quantidade },
    { header: "Saldo Após", render: (row) => row.saldoApos },
    { header: "Local", render: (row) => row.local.nome },
  ];

  const colunasReq: TableColumn<AlmoxarifadoRequisicaoPublic>[] = [
    {
      header: "Data",
      render: (row) =>
        new Date(row.criadoEm).toLocaleDateString(),
    },
    { header: "Órgão", render: (row) => row.orgao.nome },
    { header: "Status", render: (row) => row.status },
    {
      header: "Itens",
      render: (row) =>
        row.itens.map((i, idx) => (
          <div key={idx}>
            {i.item.nome} ({i.quantidadeAtendida}/
            {i.quantidadeSolicitada}) {i.item.unidadeMedida}
          </div>
        )),
    },
  ];

  /* ======================================================
     RENDER
  ====================================================== */

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">
        Almoxarifado – Consulta Pública
      </h1>

      {/* ABAS */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={aba === "itens" ? "primary" : "outline"}
          onClick={() => setAba("itens")}
        >
          Itens
        </Button>
        <Button
          variant={aba === "movimentacoes" ? "primary" : "outline"}
          onClick={() => setAba("movimentacoes")}
        >
          Movimentações
        </Button>
        <Button
          variant={aba === "requisicoes" ? "primary" : "outline"}
          onClick={() => setAba("requisicoes")}
        >
          Requisições
        </Button>
      </div>

      {/* ========================== ITENS ========================== */}
      {aba === "itens" && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <Input
              placeholder="Buscar item"
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
            />
            <Input
              placeholder="Categoria (nome)"
              value={categoriaNome}
              onChange={(e) => setCategoriaNome(e.target.value)}
            />
            <Input
              placeholder="Local ID"
              value={localIdItem}
              onChange={(e) => setLocalIdItem(e.target.value)}
            />

            <label className="flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                checked={comEstoque}
                onChange={(e) => setComEstoque(e.target.checked)}
              />
              Com estoque
            </label>

            <label className="flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                checked={semEstoque}
                onChange={(e) => setSemEstoque(e.target.checked)}
              />
              Sem estoque
            </label>

            <select
              value={orderItens}
              onChange={(e) => setOrderItens(e.target.value)}
            >
              <option value="nome">Ordenar por nome</option>
            </select>

            <Button
              onClick={() => {
                setPaginaItens(1);
                carregarItens();
              }}
            >
              Filtrar
            </Button>
          </div>

          <Table columns={colunasItens} data={itens} loading={loading} />
          <Pagination
            pagina={paginaItens}
            totalPaginas={totalPaginasItens}
            limite={20}
            onPageChange={setPaginaItens}
            onLimitChange={() => {}}
          />
        </>
      )}

      {/* ========================== MOVIMENTAÇÕES ========================== */}
      {aba === "movimentacoes" && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <Input
              placeholder="Item (nome)"
              value={itemNomeMov}
              onChange={(e) => setItemNomeMov(e.target.value)}
            />
            <Input
              type="date"
              value={dataInicioMov}
              onChange={(e) => setDataInicioMov(e.target.value)}
            />
            <Input
              type="date"
              value={dataFimMov}
              onChange={(e) => setDataFimMov(e.target.value)}
            />

            <select
              value={tipoMov}
              onChange={(e) => setTipoMov(e.target.value)}
            >
              <option value="">Todos os tipos</option>
              <option value="ENTRADA">Entrada</option>
              <option value="SAIDA">Saída</option>
              <option value="AJUSTE">Ajuste</option>
            </select>

            <Button
              onClick={() => {
                setPaginaMov(1);
                carregarMovimentacoes();
              }}
            >
              Filtrar
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                downloadPublicMovimentacoesCSV({
                  itemNome: itemNomeMov,
                  itemId: itemIdMov,
                  localId: localIdMov,
                  tipo: tipoMov,
                  dataInicio: dataInicioMov,
                  dataFim: dataFimMov,
                })
              }
            >
              Exportar CSV
            </Button>
          </div>

          <Table
            columns={colunasMov}
            data={movimentacoes}
            loading={loading}
          />
          <Pagination
            pagina={paginaMov}
            totalPaginas={totalPaginasMov}
            limite={20}
            onPageChange={setPaginaMov}
            onLimitChange={() => {}}
          />
        </>
      )}

      {/* ========================== REQUISIÇÕES ========================== */}
      {aba === "requisicoes" && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <Input
              placeholder="Item solicitado"
              value={itemNomeReq}
              onChange={(e) => setItemNomeReq(e.target.value)}
            />

            <select
              value={statusReq}
              onChange={(e) => setStatusReq(e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="ATENDIDA">Atendida</option>
              <option value="CANCELADA">Cancelada</option>
            </select>
            <Input
              type="date"
              value={dataInicioReq}
              onChange={(e) => setDataInicioReq(e.target.value)}
            />
            <Input
              type="date"
              value={dataFimReq}
              onChange={(e) => setDataFimReq(e.target.value)}
            />

            <Button
              onClick={() => {
                setPaginaReq(1);
                carregarRequisicoes();
              }}
            >
              Filtrar
            </Button>
          </div>

          <Table
            columns={colunasReq}
            data={requisicoes}
            loading={loading}
          />
          <Pagination
            pagina={paginaReq}
            totalPaginas={totalPaginasReq}
            limite={20}
            onPageChange={setPaginaReq}
            onLimitChange={() => {}}
          />
        </>
      )}
    </div>
  );
}
