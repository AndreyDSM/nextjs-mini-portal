import "@/styles/public-home.css";

import { cookies } from "next/headers";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { prisma } from "@brportais/prisma";
import Footer from "@/components/layout/Footer";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const clienteId = (await cookieStore).get("clienteId")?.value ?? null;

  let tenant = null;

  if (clienteId) {
    tenant = await prisma.cliente.findUnique({
      where: { id: clienteId },
      select: {
        id: true,
        nome: true,
        logoUrl: true,
        dominio: true,
        modulos: {
          select: {
            modulo: {
              select: {
                nome: true,
              },
            },
          },
        },
      },
    });
  }

  return (
    <>
      <Topbar clienteId={clienteId} />

      {/* 👇 agora o Header recebe o tenant */}
      <Header tenant={tenant} />

      <div className="portal-breadcrumb-wrapper">
        <div className="portal-container">
          <Breadcrumbs />
        </div>
      </div>

      <main className="portal-container">{children}</main>

      <Footer tenant={tenant} />
    </>
  );
}
