import {
  PrismaClient,
  PerfilUsuario,
  OrganizacionalTipo,
  TipoVinculo,
  FaseDespesa,
  StatusManifestacao,
  TipoManifestacao,
  TipoCargo,
  AlmoxarifadoStatusRequisicao,
  AlmoxarifadoTipoMovimento
  
} from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * Reexporta APENAS ENUMS (runtime-safe)
 */
export {
  PerfilUsuario,
  OrganizacionalTipo,
  TipoVinculo,
  FaseDespesa,
  StatusManifestacao,
  TipoManifestacao,
  TipoCargo,
  AlmoxarifadoStatusRequisicao,
  AlmoxarifadoTipoMovimento
};

export default prisma;
