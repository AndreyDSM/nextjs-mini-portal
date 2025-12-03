  import { NextRequest } from "next/server";
  import { findTenantByDomain } from "./findTenantByDomain";

  export async function getClienteByRequest(req: NextRequest) {
    const host = req.headers.get("host") || "";
    const domain = host.split(":")[0];

    const cliente = await findTenantByDomain(domain);
    return cliente; 
  }
