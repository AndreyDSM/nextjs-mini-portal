"use client";

import { useState } from "react";
import { Input } from "@/src/components/ui/Input/input";
import { useRouter } from "next/navigation";

export default function ConsultarEsicPage() {
  const [protocolo, setProtocolo] = useState("");
  const router = useRouter();

  function buscar() {
    if (!protocolo.trim()) return;
    router.push(`/esic/consultar/${protocolo.trim()}`);
  }

  return (
    <div className="consultar-container">
      <h1>Consultar Protocolo</h1>
      <p>Digite o número do protocolo para acompanhar sua solicitação.</p>

      <div className="consultar-box">
        <Input
          label="Número do Protocolo"
          value={protocolo}
          onChange={(e) => setProtocolo(e.target.value)}
          placeholder="Ex: ESIC-2025-AB12"
        />
        <br></br>
        <button className="btn-primary" onClick={buscar}>
          Consultar
        </button>
      </div>
    </div>
  );
}
