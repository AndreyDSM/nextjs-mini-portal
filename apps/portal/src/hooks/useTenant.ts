"use client";

import { useEffect, useState } from "react";

export function useTenant() {
  const [tenant, setTenant] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const resp = await fetch("/api/tenant/me");
        const data = await resp.json();
        if (data.sucesso) setTenant(data.cliente);
      } catch (e) {
        console.error("Erro ao carregar tenant:", e);
      }
      setLoading(false);
    }
    load();
  }, []);

  return { tenant, loading };
}
