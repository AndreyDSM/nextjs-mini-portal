"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setLoading(true);

    try {
      // ✅ 1️⃣ BUSCAR TENANT PELO DOMÍNIO
      const tenantRes = await fetch("/api/tenant/me", {
        credentials: "include",
      });

      const tenantData = await tenantRes.json();

      if (!tenantData?.sucesso) {
        setErro("Não foi possível identificar o órgão.");
        setLoading(false);
        return;
      }

      const clienteId = tenantData.cliente.id;

      // ✅ 2️⃣ LOGIN COM CLIENTE CORRETO
      const resp = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-cliente-id": clienteId,
        },
        body: JSON.stringify({ email, senha }),
        credentials: "include",
      });

      const data = await resp.json();

      if (!data.sucesso) {
        setErro(data.mensagem || "Credenciais inválidas.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      
    } catch (err) {
      console.error(err);
      setErro("Erro ao conectar ao servidor.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-card">
      <h1>Acesso ao Sistema</h1>

      {erro && (
        <p style={{ color: "red", fontSize: "0.9rem", textAlign: "center" }}>
          {erro}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Acessando..." : "Acessar"}
        </button>
      </form>
    </div>
  );
}
