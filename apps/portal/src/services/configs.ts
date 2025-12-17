import { apiFetch } from "./apiFetch";


async function safeJson(res: Response) {
  try {
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

/* ========================== */
/*        FALE CONOSCO        */
/* ========================== */

export async function getFaleConosco() {
  const res = await apiFetch(`/api/fale-conosco/admin`, {
    credentials: "include",
  });

  return safeJson(res);
}

export async function saveFaleConosco(data: any, isEdit = false) {
  const res = await apiFetch(`/api/fale-conosco/admin`, {
    method: isEdit ? "PUT" : "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return safeJson(res);
}

/* ========================== */
/*          ENDEREÇO          */
/* ========================== */

export async function getEndereco() {
  const res = await apiFetch(`/api/endereco/admin`, {
    credentials: "include",
  });

  return safeJson(res);
}

export async function saveEndereco(data: any, isEdit = false) {
  const res = await apiFetch(`/api/endereco/admin`, {
    method: isEdit ? "PUT" : "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return safeJson(res);
}
