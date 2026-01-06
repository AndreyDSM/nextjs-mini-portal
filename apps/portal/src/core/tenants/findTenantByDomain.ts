import {prisma} from "@brportais/prisma";

export async function findTenantByDomain(host: string) {
  if (!host) return null;

  // host = "curitiba.localhost"
  // hostWithPort = "curitiba.localhost:3000"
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
    include: {
      modulos: {
        select: {
          modulo: { select: { nome: true } },
        },
      },
    },
  });
}
