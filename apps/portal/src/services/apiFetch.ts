export async function apiFetch(
    input: RequestInfo | URL,
    init?: RequestInit
  ) {
    const res = await fetch(input, {
      credentials: "include",
      ...init,
    });
  
    if (res.status === 401) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
  
      throw new Error("Sessão expirada");
    }

  
    return res;
  }
  