// src/services/esic.ts

// Lista todos os pedidos do admin
// Listagem com paginação, busca e filtros
export async function listEsicAdmin(params: {
  pagina?: number;
  limite?: number;
  status?: string;
  search?: string;
}) {
  const query = new URLSearchParams();

  if (params.pagina) query.append("pagina", params.pagina.toString());
  if (params.limite) query.append("limite", params.limite.toString());
  if (params.status) query.append("status", params.status);
  if (params.search) query.append("search", params.search);

  const res = await fetch(`/api/esic/admin/pedidos?${query.toString()}`, {
    credentials: "include",
  });

  return res.json();
}

export async function getEsicHistorico(id: string) {
  const res = await fetch(`/api/esic/admin/pedidos/${id}/historico`, {
    credentials: "include",
  });
  return res.json();
}


  // Detalhar um pedido
  export async function getEsicPedido(id: string) {
    const res = await fetch(`/api/esic/admin/pedidos/${id}`, {
      credentials: "include",
    });
    return res.json();
  }
  
  // Enviar resposta
  export async function responderEsicPedido(id: string, texto: string) {
    const res = await fetch(`/api/esic/admin/pedidos/${id}/responder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ texto }),
    });
    return res.json();
  }
  
  // Prorrogar prazo
  export async function prorrogarEsicPedido(id: string, dias: number, justificativa: string) {
    const res = await fetch(`/api/esic/admin/pedidos/${id}/prorrogar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ dias, justificativa }),
    });
    return res.json();
  }
  
  // Negativa / Indeferimento
  export async function negarEsicPedido(id: string, justificativa: string, baseLegal: string) {
    const res = await fetch(`/api/esic/admin/pedidos/${id}/negativa`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        justificativa,
        baseLegal,
      }),
    });
  
    return res.json();
  }
  
  
  // Encerrar
  export async function encerrarEsicPedido(id: string) {
    const res = await fetch(`/api/esic/admin/pedidos/${id}/encerrar`, {
      method: "POST",
      credentials: "include",
    });
    return res.json();
  }
  
  // Responder recurso
  export async function responderEsicRecurso(
    pedidoId: string,
    recursoId: string,
    resposta: string
  ) {
    const res = await fetch(
      `/api/esic/admin/pedidos/${pedidoId}/recursos/${recursoId}/responder`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ resposta }),
      }
    );
    return res.json();
  }
  
  