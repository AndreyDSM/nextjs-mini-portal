import { prisma } from "../lib/prisma";

export async function findTenantByDomain(domain: string) {
  return await prisma.cliente.findFirst({
    where: {
      OR: [
        { dominio: domain },
        { dominioDev: domain }
      ]
    },
  });
}
