"use client";

import { useEffect, useState } from "react";
import { ClienteInfo } from "@/src/types/cliente";

export default function Home() {
  const [cliente, setCliente] = useState<ClienteInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const resp = await fetch("/api/tenant/me");
        const data = await resp.json();

        if (data?.sucesso) {
          setCliente(data.cliente);
        }
      } catch (e) {
        console.error("Erro:", e);
      }

      setLoading(false);
    }

    load();
  }, []);

  if (loading) return <p>Carregando...</p>;
  if (!cliente) return <p>Erro ao carregar informações.</p>;

  return (
    <div>
      <h1>Bem-vindo ao portal de {cliente.nome}</h1>

      <ul>
        {cliente.modulos.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </div>
  );
}
