import { prisma } from "@brportais/prisma";

type RequireTenantModuleParams = {
  clienteId: string;
  modulo: string;
};

export async function requireTenantModule({
  clienteId,
  modulo,
}: RequireTenantModuleParams): Promise<boolean> {
  const moduloAtivo = await prisma.clienteModulo.findFirst({
    where: {
      clienteId,
      ativo: true,
      modulo: {
        nome: modulo,
      },
    },
    select: { id: true },
  });

  return !!moduloAtivo;
}
