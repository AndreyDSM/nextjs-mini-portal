"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setLoading(true);

    try {
      // pegamos o clienteId armazenado pelo middleware
      const clienteId = document.cookie
        .split("; ")
        .find((row) => row.startsWith("clienteId="))
        ?.split("=")[1];

      if (!clienteId) {
        setErro("Cliente não identificado (multi-tenant).");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-cliente-id": clienteId,
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setErro(json.erro || "Falha no login.");
        setLoading(false);
        return;
      }

      // sucesso
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setErro("Erro inesperado.");
    }

    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Acesso ao Sistema
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          {erro && (
            <div className="rounded bg-red-100 p-3 text-red-700">
              {erro}
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium">E-mail</label>
            <input
              type="email"
              required
              className="w-full rounded border p-2"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Senha</label>
            <input
              type="password"
              required
              className="w-full rounded border p-2"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-300"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
