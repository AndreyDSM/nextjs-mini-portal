import "../styles/tailwind.css";
import "../styles/base.css";
import "../styles/theme.css";
import "../styles/dashboard.css";

import { cookies } from "next/headers";
import { prisma } from "@brportais/prisma";
import { Providers } from "./Providers";
import VLibras from "@/src/components/layout/VLibras";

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
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="bg-white text-gray-900">

        {/* 👋 VLibras (client component) */}
        <VLibras />

        <Providers>
          <main id="conteudo-principal" className="min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
