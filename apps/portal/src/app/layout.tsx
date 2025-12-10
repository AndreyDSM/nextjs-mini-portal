import "../styles/tailwind.css";
import "../styles/base.css";
import "../styles/theme.css";
import "../styles/dashboard.css";

import { cookies } from "next/headers";
import { prisma } from "@brportais/prisma";
import { Providers } from "./Providers";
import VLibras from "@/src/components/layout/VLibras";
import Footer from "@/src/components/layout/Footer";

export const metadata = {
  title: "Portal Transparência",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const clienteId = cookieStore.get("clienteId")?.value;

  let tenant = null;

  if (clienteId) {
    tenant = await prisma.cliente.findUnique({
      where: { id: clienteId },
      include: {
        modulos: {
          include: {
            modulo: true,
          },
        },
      },
    });
  }

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="bg-white text-gray-900">

        {/* VLibras */}
        <VLibras />

        <Providers>
          <main id="conteudo-principal" className="min-h-screen">
            {children}
          </main>

          <Footer tenant={tenant} />
          
        </Providers>
      </body>
    </html>
  );
}
