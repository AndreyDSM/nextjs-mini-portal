import "./../../styles/base.css";
import "./../../styles/public-home.css";
import "./../../styles/tailwind.css";

import { cookies } from "next/headers";
import Topbar from "@/src/components/layout/Topbar";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";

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

      <main className="portal-container py-6">{children}</main>

      <Footer clienteId={clienteId} />
    </>
  );
}
