"use client";

import { useEffect, useState } from "react";

export type UsuarioAuth = {
  id: string;
  nome: string;
  perfil: string;
  clienteId: string | null;
  modulos: {
    modulo: string;
    perfil: string;
  }[];
};

export function useAuth() {
  const [usuario, setUsuario] = useState<UsuarioAuth | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        if (!res.ok) {
          setUsuario(null);
          return;
        }

        const data = await res.json();
        setUsuario(data.usuario);
      } catch {
        setUsuario(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  return { usuario, loading };
}
