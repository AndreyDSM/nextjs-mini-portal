"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { getPublicOrgaosComGestores } from "@/src/services/OrganizacionalPublic";
import { Input } from "@/src/components/ui/Input/input";
import { LoadingButton } from "@/src/components/ui/Button/LoadingButton";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { Select } from "@/src/components/ui/Input/select";
import { Modal } from "@/src/components/ui/Modal/Modal";
import { Card } from "@/src/components/ui/Card/Card";
import { GestorModal } from "@/src/components/modules/organizacional/GestorModal";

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

type OrgaoPublic = {
  id: string;
  nome: string;
  sigla?: string;
  tipo: string;
  descricao?: string;
  gestorAtual?: GestorPublic | null;
  enderecos?: EnderecoPublic[];
  telefones?: TelefonePublic[];
};


type EnderecoPublic = {
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
};

type TelefonePublic = {
  telefone: string;
  tipo?: string;
};


export default function OrganizacionalPublicPage() {
  const [orgaos, setOrgaos] = useState<OrgaoPublic[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [tipo, setTipo] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedOrgao, setSelectedOrgao] = useState<OrgaoPublic | null>(null);
  const [selectedGestor, setSelectedGestor] = useState<GestorPublic | null>(null);

  async function loadOrgaos() {
    setLoading(true);
    try {
      const res = await getPublicOrgaosComGestores(page, 10, search, tipo);
      if (res?.sucesso) {
        setOrgaos(res.orgaos || []);
        setTotalPages(res.pagination?.totalPages || 1);
      } else {
        setOrgaos([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error("Erro ao carregar órgãos com gestores:", err);
      setOrgaos([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrgaos();
  }, [page, search, tipo]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 mt-3">
        Estrutura Organizacional
      </h1>

      {/* FILTROS */}
      <div className="flex flex-wrap gap-2 items-end mb-3">
        <Input
          placeholder="Buscar órgão"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[200px]"
        />

        <Select
          label="Tipo de Órgão"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          options={[
            { value: "", label: "Todos os tipos" },
            { value: "PREFEITURA", label: "Prefeitura" },
            { value: "SECRETARIA", label: "Secretaria" },
          ]}
          className="w-48"
        />

        <LoadingButton
          loading={loading}
          onClick={loadOrgaos}
          className="h-10 mt-5"
        >
          Filtrar
        </LoadingButton>
      </div>

      {/* LISTA */}
      {loading ? (
        <p>Carregando órgãos...</p>
      ) : orgaos.length === 0 ? (
        <p>Nenhum órgão encontrado.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {orgaos.map((orgao) => (
            <Card
              key={orgao.id}
              title={orgao.nome}
              footer={
                <Button
                  variant="primary"
                  onClick={() => setSelectedOrgao(orgao)}
                >
                  Detalhes
                </Button>
              }
            >
              {orgao.gestorAtual && (
                <p className="text-sm mt-1">
                  Secretário(a): {orgao.gestorAtual.nome}
                </p>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* PAGINAÇÃO */}
      <div className="mt-6">
        <Pagination
          pagina={page}
          totalPaginas={totalPages}
          limite={10}
          onPageChange={setPage}
          onLimitChange={() => { }}
        />
      </div>

      <Modal
        open={!!selectedOrgao}
        onClose={() => setSelectedOrgao(null)}
        width="820px"
      >
        {selectedOrgao && (
          <div className="flex flex-col gap-6">

            {/* CABEÇALHO */}
            <div>
              <h2 className="text-2xl font-bold">
                {selectedOrgao.nome}
              </h2>
            </div>

            {/* CONTEÚDO */}
            {selectedOrgao.gestorAtual ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* FOTO */}
                <div className="flex flex-col items-center text-center">
                  <img
                    src={
                      selectedOrgao.gestorAtual.fotoUrl ||
                      "/default-user.svg"
                    }
                    alt="Foto do gestor"
                    className="w-36 h-36 rounded-full object-cover border shadow"
                  />

                  <h3 className="mt-3 font-semibold text-lg">
                    {selectedOrgao.gestorAtual.nome}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {selectedOrgao.gestorAtual.cargo}
                  </p>
                </div>

                {/* DADOS */}
                <div className="md:col-span-2 space-y-3 text-sm">

                  {selectedOrgao.gestorAtual.email && (
                    <div className="flex items-center gap-3">
                      <img src="/icons/fale_conosco/mail.svg" className="w-5 h-5 invert opacity-70" />
                      <span>{selectedOrgao.gestorAtual.email}</span>
                    </div>
                  )}

                  {selectedOrgao.telefones && selectedOrgao.telefones.length > 0 && (
                    <div className="flex items-center gap-3">
                      <img src="/icons/fale_conosco/phone.svg" className="w-5 h-5 invert opacity-70" alt="Telefone" />
                      <span>
                        {selectedOrgao.telefones
                          .map(t => t.telefone) // Iterando sobre os telefones
                          .join(" | ")} {/* Exibindo os telefones separados por " | " */}
                      </span>
                    </div>
                  )}

                  {selectedOrgao.enderecos && selectedOrgao.enderecos.length > 0 ? (
                    selectedOrgao.enderecos.map((endereco, index) => (
                      <div key={index} className="mb-3 text-gray-700">
                        <div className="flex items-center gap-3">
                          <img src="/icons/fale_conosco/location.svg" className="w-5 h-5 invert opacity-70" />
                          <span>{endereco.logradouro}
                            {endereco.numero && `, ${endereco.numero}`}  |  {endereco.bairro && `${endereco.bairro} - `}  {endereco.cidade}/{endereco.estado} | CEP: {endereco.cep}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">
                      Endereço não informado.
                    </p>
                  )}

                  {(selectedOrgao.gestorAtual.inicioGestao ||
                    selectedOrgao.gestorAtual.fimGestao) && (
                      <div className="flex items-center gap-3">
                        <img src="/icons/fale_conosco/calendar.svg" className="w-5 h-5 invert opacity-70" />
                        <span>
                          {selectedOrgao.gestorAtual.inicioGestao
                            ? new Date(
                              selectedOrgao.gestorAtual.inicioGestao
                            ).toLocaleDateString()
                            : "—"}
                          {" "}até{" "}
                          {selectedOrgao.gestorAtual.fimGestao
                            ? new Date(
                              selectedOrgao.gestorAtual.fimGestao
                            ).toLocaleDateString()
                            : "Atual"}
                        </span>
                      </div>
                    )}

                  {selectedOrgao.gestorAtual.endereco && (
                    <div className="flex items-center gap-3">
                      <img src="/icons/location.svg" className="w-5 h-5 invert opacity-70" />
                      <span>{selectedOrgao.gestorAtual.endereco}</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">
                Este órgão não possui gestor cadastrado.
              </p>
            )}

            <div className="border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">

                {/* COLUNA DIREITA – TELEFONES + DESCRIÇÃO */}
                <div className="flex flex-col gap-4">

                  {/* DESCRIÇÃO */}
                  {selectedOrgao.descricao && (
                    <div>
                      <h4 className="font-semibold mb-2">Descrição</h4>
                      <p className="text-gray-700">
                        {selectedOrgao.descricao}
                      </p>
                    </div>
                  )}

                </div>
              </div>
            </div>


            {/* AÇÕES */}
            <div className="flex justify-end">
              <Button
                onClick={() => setSelectedOrgao(null)}
                variant="outline"
              >
                Fechar
              </Button>
            </div>

          </div>
        )}
      </Modal>

      <GestorModal
        open={!!selectedGestor}
        gestor={selectedGestor}
        onClose={() => setSelectedGestor(null)}
      />
    </div>
  );
}
