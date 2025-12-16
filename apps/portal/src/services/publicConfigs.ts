/* ========================== */
/*         UTILIDADES         */
/* ========================== */

export async function safeJson(res: Response) {
  try {
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

export function getBaseUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

/* ========================== */
/*         TENANT / ME        */
/* ========================== */

export async function getTenantMe() {
  const base = getBaseUrl();

  try {
    const res = await fetch(`${base}/api/tenant/me`, {
      cache: "no-store",
    });

    return await safeJson(res);
  } catch (err) {
    console.error("Erro ao carregar tenant/me:", err);
    return null;
  }
}

/* ========================== */
/*       ENDEREÇO PUBLIC      */
/* ========================== */

export async function getPublicEndereco(clienteId: string | null) {
  const base = getBaseUrl();

  const res = await fetch(`${base}/api/endereco/public`, {
    headers: clienteId ? { "x-cliente-id": clienteId } : {},
    cache: "no-store",
  });

  return safeJson(res);
}

/* ========================== */
/*     FALE CONOSCO PUBLIC    */
/* ========================== */

export async function getPublicFaleConosco(clienteId: string | null) {
  const base = getBaseUrl();

  const res = await fetch(`${base}/api/fale-conosco/public`, {
    headers: clienteId ? { "x-cliente-id": clienteId } : {},
    cache: "no-store",
  });

  return safeJson(res);
}
