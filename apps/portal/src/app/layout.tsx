import "../styles/tailwind.css";
import { cookies } from "next/headers";
import { prisma } from "@brportais/prisma";
import { Providers } from "./Providers";

export const metadata = {
  title: "Portal Transparência",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const clienteId = cookieStore.get("clienteId")?.value;

  let cliente = null;

  if (clienteId) {
    cliente = await prisma.cliente.findUnique({
      where: { id: clienteId },
    });
  }

  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
