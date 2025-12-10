import "./../../styles/public-home.css";

import { cookies } from "next/headers";
import Topbar from "@/src/components/layout/Topbar";
import Header from "@/src/components/layout/Header";
import Breadcrumbs from "@/src/components/layout/Breadcrumbs";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const clienteId = (await cookieStore).get("clienteId")?.value ?? null;

  return (
    <>
      <Topbar clienteId={clienteId} />
      <Header clienteId={clienteId} />

      {/* 🔽 Breadcrumb logo abaixo do header */}
      <div className="portal-breadcrumb-wrapper">
        <div className="portal-container">
          <Breadcrumbs />
        </div>
      </div>

      <main className="portal-container">{children}</main>
    </>
  );
}
