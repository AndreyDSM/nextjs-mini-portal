"use client";

interface Props {
  protocolo: string;
}

export default function EsicNotFound({ protocolo }: Props) {
  return (
    <div className="esic-notfound-container">
      <h1>Protocolo Não Encontrado</h1>

      <p>
        O protocolo <strong>{protocolo}</strong> não foi localizado.  
        Verifique se foi digitado corretamente.
      </p>

      <div className="notfound-actions">
        <a href="/esic/consultar" className="btn-secondary">
          🔎 Consultar outro protocolo
        </a>

        <a href="/esic" className="btn-primary">
          ➕ Criar novo pedido
        </a>
      </div>
    </div>
  );
}
