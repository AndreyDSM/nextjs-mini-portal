import { NextRequest, NextResponse } from "next/server";
import prisma, { FaseDespesa } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  id: z.string().uuid("Id da despesa inválido."),
});


