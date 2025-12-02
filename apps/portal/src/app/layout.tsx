import "../styles/tailwind.css";

export const metadata = {
  title: "Portal Transparência",
};
import { cookies } from "next/headers";
import { prisma } from "@brportais/prisma";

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
      where: { id: clienteId },
    });
  }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
