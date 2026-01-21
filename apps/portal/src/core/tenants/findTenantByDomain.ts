import { prisma } from "@brportais/prisma";

export async function findTenantByDomain(host: string) {
  if (!host) return null;

  const hostWithPort = `${host}:3000`;

  return prisma.cliente.findFirst({
    where: {
      OR: [
        { dominio: host },
        { dominio: hostWithPort },
        { dominioDev: host },
        { dominioDev: hostWithPort },
      ],
    },
    select: {
      id: true,
      nome: true,
      dominio: true,
      dominioDev: true,
      logoUrl: true,
      modulos: {
        select: {
          modulo: {
            select: {
              codigo: true,
              nome: true,
            },
          },
        },
      },
    },
  });
}
