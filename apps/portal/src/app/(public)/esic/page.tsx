"use client";

import { useState } from "react";
import { criarPedidoPublic } from "@/src/services/esicPublic";
import { Input } from "@/src/components/ui/Input/input";
import Link from "next/link";
import "./public-esic.css";
import { Textarea } from "@/src/components/ui/Textarea/textarea";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";


export default function NovaSolicitacaoPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    nome: "",
    email: "",
    assunto: "",
    descricao: "",
    anonimo: false,
    telefone: "",
  });

  const [protocolo, setProtocolo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function setValue(key: string, value: any) {
    setForm({ ...form, [key]: value });
  }

  async function enviar() {
    if (!form.anonimo) {
      if (!form.nome.trim()) {
        showToast("O campo Nome é obrigatório.", "error");
        return;
      }
      if (!form.email.trim()) {
        showToast("O campo Email é obrigatório.", "error");
        return;
      }
    }
  
    // 🔹 Sempre obrigatórios
    if (!form.assunto.trim()) {
      showToast("O campo Assunto é obrigatório.", "error");
      return;
    }
  
    if (!form.descricao.trim()) {
      showToast("O campo Descrição é obrigatório.", "error");
      return;
    }
  
    setLoading(true);
    const res = await criarPedidoPublic(form);
    setLoading(false);
  
    if (!res || !res.sucesso) {
      showToast(res?.erro || "Erro ao enviar solicitação.", "error");
      return;
    }
  
    showToast("Solicitação enviada com sucesso!", "success");
    setProtocolo(res.protocolo);
  }
  


  // ======================================
  // TELA APÓS ENVIAR PEDIDO
  // ======================================
  if (protocolo) {
    return (
      <div className="esic-layout">
        <div className="esic-main">
          <h1>Pedido Enviado com Sucesso</h1>
          <p>Anote seu número de protocolo:</p>

          <div className="protocolo-box">{protocolo}</div>

          <Link href={`/esic/consultar/${protocolo}`} className="btn-primary">
            Consultar este Pedido
          </Link>

          <div className="links-secundarios">
            <Link href="/esic/solicitar">Criar novo pedido</Link>
            <Link href="/esic/consultar">Consultar outro protocolo</Link>
          </div>
        </div>

        {/* MENU LATERAL */}
        <aside className="esic-sidebar">
          <h3>Opções</h3>
          <ul>
            <li>
              <Link href="/esic/consultar">Consultar protocolo</Link>
            </li>
            <li>
              <Link href="/faq">Perguntas frequentes</Link>
            </li>
            <li>
              <Link href="/ouvidoria">Ouvidoria</Link>
            </li>
          </ul>
        </aside>
      </div>
    );
  }

  // ======================================
  // FORMULÁRIO INICIAL
  // ======================================
  return (
    <div className="esic-layout">
      {/* COLUNA PRINCIPAL */}
      <div className="esic-main">
        <h1>Novo Pedido de Informação</h1>
        <p>Preencha o formulário abaixo para solicitar informações ao órgão público.</p>

        <div className="form-grid">
          {!form.anonimo && (
            <>
              <Input
                label="Nome *"
                value={form.nome}
                onChange={(e) => setValue("nome", e.target.value)}
              />
              <Input
                label="Email *"
                value={form.email}
                onChange={(e) => setValue("email", e.target.value)}
              />
              <Input
                label="Telefone"
                value={form.telefone}
                onChange={(e) => setValue("telefone", e.target.value)}
              />
            </>
          )}

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.anonimo}
              onChange={(e) => setValue("anonimo", e.target.checked)}
            />
            Enviar pedido de forma anônima
          </label>

          <Input
            label="Assunto *"
            value={form.assunto}
            onChange={(e) => setValue("assunto", e.target.value)}
          />

          <Textarea
            label="Descrição *"
            rows={6}
            placeholder="Descreva claramente a informação desejada..."
            value={form.descricao}
            onChange={(e) => setValue("descricao", e.target.value)}
          />

        </div>

        <button
          className="btn-primary"
          onClick={enviar}
          disabled={loading}
        >
          {loading ? "Enviando..." : "Enviar Pedido"}
        </button>

      </div>

      {/* MENU LATERAL */}
      <aside className="esic-sidebar">
        <h3>Consulta e Ajuda</h3>

        <Link href="/esic/consultar" className="btn-secondary">
          🔍 Consultar protocolo
        </Link>
      </aside>
    </div>
  );
}
