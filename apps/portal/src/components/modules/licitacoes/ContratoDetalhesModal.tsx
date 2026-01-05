"use client";

import { Button } from "@/src/components/ui/Button/Button";
import { formatCurrencyBR } from "@/src/core/utils/utils";

function money(value: unknown): string {
  const n = Number(value ?? 0);
  return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
}

function date(value?: string) {
  return value
    ? new Date(value).toLocaleDateString("pt-BR")
    : "-";
}

export function ContratoDetalhesModal({
  contrato,
  onClose,
  onAditivos,
}: {
  contrato: any;
  onClose: () => void;
  onAditivos: () => void;
}) {
  return (
    <div className="w-full max-w-2xl space-y-5">
      <h2 className="text-lg font-semibold">Detalhes do Contrato</h2>

      {/* 🔹 IDENTIFICAÇÃO */}
      <section className="border rounded p-3 space-y-1 text-sm">
        <h3 className="font-semibold text-slate-700">Identificação</h3>
        <div><strong>Nº do contrato:</strong> {contrato.numeroContrato}</div>
        <div><strong>Valor:</strong> {money(contrato.valor)}</div>
        <div><strong>Data de assinatura:</strong> {date(contrato.dataAssinatura)}</div>
        <div>
          <strong>Vigência:</strong>{" "}
          {date(contrato.inicioVigencia)} →{" "}
          {contrato.fimVigencia ? date(contrato.fimVigencia) : "Indeterminada"}
        </div>
      </section>

      {/* 🔹 FORNECEDOR */}
      <section className="border rounded p-3 space-y-1 text-sm">
        <h3 className="font-semibold text-slate-700">Fornecedor</h3>
        <div><strong>Nome:</strong> {contrato.fornecedorNome}</div>
        <div><strong>Documento:</strong> {contrato.fornecedorDocumento}</div>
      </section>

      {/* 🔹 PROCESSO VINCULADO */}
      {contrato.processo && (
        <section className="border rounded p-3 space-y-1 text-sm">
          <h3 className="font-semibold text-slate-700">Processo Vinculado</h3>
          <div>
            <strong>Processo:</strong>{" "}
            {contrato.processo.numeroProcesso}/{contrato.processo.ano}
          </div>
          <div><strong>Órgão:</strong> {contrato.processo.orgaoNome}</div>
          <div><strong>Modalidade:</strong> {contrato.processo.modalidade}</div>
          <div>
            <strong>Critério:</strong>{" "}
            {contrato.processo.criterioJulgamento}
          </div>
          <div className="pt-1">
            <strong>Objeto:</strong>
            <p className="text-slate-600">
              {contrato.processo.objeto}
            </p>
          </div>
        </section>
      )}

      {/* 🔹 STATUS / AUDITORIA */}
      <section className="border rounded p-3 space-y-1 text-sm">
        <h3 className="font-semibold text-slate-700">Status</h3>
        <div>
          <strong>Publicado no PNCP:</strong>{" "}
          {contrato.publicadoPNCP ? "Sim" : "Não"}
        </div>
        <div><strong>Criado em:</strong> {date(contrato.criadoEm)}</div>
        <div><strong>Última atualização:</strong> {date(contrato.atualizadoEm)}</div>
      </section>

      {/* 🔹 AÇÕES */}
      <div className="flex justify-between pt-2">
        <Button onClick={onAditivos}>Aditivos</Button>
        <Button className="btn-secondary" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  );
}
