"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleLogin() {
    setLoading(true);
    setErro("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, senha }),
    });

    const data = await res.json();
    setLoading(false);

    if (!data.sucesso) {
      setErro(data.mensagem || "Erro ao fazer login");
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Login Administrativo</h1>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="E-mail" />
      <input type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="Senha" />
      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </button>
      {erro && <p>{erro}</p>}
    </div>
  );
}
