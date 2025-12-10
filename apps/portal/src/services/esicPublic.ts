/* ============================================================
   UTILITÁRIOS PADRÃO (MESMO PADRÃO DO publicConfig)
============================================================ */

function getClienteId() {
  if (typeof document === "undefined") return null;

  const match = document.cookie.match(/clienteId=([^;]+)/);
  return match ? match[1] : null;
}

async function safeJson(res: Response) {
  try {
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

function getBaseUrl() {
  if (typeof window !== "undefined") {
    return window.location.origin; 
  }
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}


/* ============================================================
   ESIC — SERVIÇOS PÚBLICOS
============================================================ */

/* ------------------------------------------------------------
   1️⃣ CRIAR NOVO PEDIDO PÚBLICO
------------------------------------------------------------ */
export async function criarPedidoPublic(data: any) {
  const base = getBaseUrl();
  const clienteId = getClienteId();

  const res = await fetch(`${base}/api/esic/public/pedidos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(clienteId ? { "x-cliente-id": clienteId } : {}),
    },
    body: JSON.stringify(data),
  });

  return safeJson(res);
}

/* ------------------------------------------------------------
   2️⃣ CONSULTAR PEDIDO POR PROTOCOLO
------------------------------------------------------------ */
export async function consultarPedidoPublic(protocolo: string) {
  const base = getBaseUrl();
  const clienteId = getClienteId();

  const res = await fetch(`${base}/api/esic/public/protocolo/${protocolo}`, {
    headers: clienteId ? { "x-cliente-id": clienteId } : {},
  });

  return safeJson(res);
}

/* ------------------------------------------------------------
   3️⃣ HISTÓRICO DO PEDIDO (MENSAGENS)
------------------------------------------------------------ */
export async function historicoPedidoPublic(id: string) {
  const base = getBaseUrl();
  const clienteId = getClienteId();

  const res = await fetch(`${base}/api/esic/public/pedidos/${id}/historico`, {
    headers: clienteId ? { "x-cliente-id": clienteId } : {},
  });

  return safeJson(res);
}

/* ------------------------------------------------------------
   4️⃣ ENVIAR MENSAGEM DO CIDADÃO
------------------------------------------------------------ */
export async function enviarMensagemPublic(id: string, texto: string) {
  const base = getBaseUrl();
  const clienteId = getClienteId();

  const res = await fetch(`${base}/api/esic/public/pedidos/${id}/mensagens`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(clienteId ? { "x-cliente-id": clienteId } : {}),
    },
    body: JSON.stringify({ texto }),
  });

  return safeJson(res);
}
