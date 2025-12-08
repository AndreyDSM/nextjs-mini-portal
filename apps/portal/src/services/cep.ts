export async function buscaCep(cep: string) {
    cep = cep.replace(/\D/g, "");
  
    if (cep.length !== 8) return null;
  
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();
      if (data.erro) return null;
      return data;
    } catch {
      return null;
    }
  }
  