import { cookies } from "next/headers";
import { prisma } from "@/src/backend/lib/prisma";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const clienteId = (await cookieStore).get("clienteId")?.value;

  let cliente = null;

  if (clienteId) {
    cliente = await prisma.cliente.findUnique({
      where: { id: clienteId }
    });
  }

  return (
    <html>
      <body>
        {cliente ? (
          <header>Portal de {cliente.nome}</header>
        ) : (
          <header>Portal</header>
        )}
        {children}
      </body>
    </html>
  );
}
