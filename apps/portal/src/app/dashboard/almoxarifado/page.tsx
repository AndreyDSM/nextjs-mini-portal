"use client";

import { useAuth } from "@/hooks/useAuth";

import AlmoxarifadoSolicitanteView from "@/components/modules/almoxarifado/AlmoxarifadoSolicitanteView";
import AlmoxarifadoAlmoxarifeView from "@/components/modules/almoxarifado/AlmoxarifadoAlmoxarifeView";
import AlmoxarifadoGestorView from "@/components/modules/almoxarifado/AlmoxarifadoGestorView";

export default function AlmoxarifadoPage() {
  const { usuario, loading } = useAuth();

  if (loading) return <p>Carregando...</p>;
  if (!usuario) return null;

  const perfilModulo = usuario.modulos.find(
    (m) => m.modulo === "ALMOXARIFADO"
  )?.perfil;

  if (usuario.perfil === "ADMIN" || perfilModulo === "GESTOR") {
    return <AlmoxarifadoGestorView />;
  }

  if (perfilModulo === "ALMOXARIFE") {
    return <AlmoxarifadoAlmoxarifeView />;
  }

  return <AlmoxarifadoSolicitanteView />;
}
