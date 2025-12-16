import "./../../styles/public-home.css";

import { cookies } from "next/headers";
import Topbar from "@/src/components/layout/Topbar";
import Header from "@/src/components/layout/Header";
import Breadcrumbs from "@/src/components/layout/Breadcrumbs";
import { prisma } from "@brportais/prisma";
import Footer from "@/src/components/layout/Footer";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const clienteId = (await cookieStore).get("clienteId")?.value ?? null;

  let tenant = null;
  if (clienteId) {
    tenant = await prisma.cliente.findUnique({
      where: { id: clienteId },
      include: {
        modulos: { include: { modulo: true } },
      },
    });
  }

  return (
    <>
      <Topbar clienteId={clienteId} />
      <Header clienteId={clienteId} />

      <div className="portal-breadcrumb-wrapper">
        <div className="portal-container">
          <Breadcrumbs />
        </div>
      </div>

      <main className="portal-container">{children}</main>

      {/* Rodapé apenas no layout público */}
      <Footer tenant={tenant} />
    </>
  );
}