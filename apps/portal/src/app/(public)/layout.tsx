import { ReactNode } from "react";
import { headers } from "next/headers";
import { findTenantByDomain } from "@/src/backend/tenants/findTenantByDomain";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const hostname = (await headers()).get("host")?.split(":")[0] || "";
  const cliente = await findTenantByDomain(hostname);

  return (
    <html>
      <body>
        <header>
          <h1>{cliente?.nome ?? "Portal"}</h1>
        </header>
        {children}
      </body>
    </html>
  );
}
