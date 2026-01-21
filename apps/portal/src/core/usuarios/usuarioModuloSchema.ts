// core/usuarios/usuarioModuloSchema.ts
import { z } from "zod";

export const usuarioModuloSchema = z.object({
  modulos: z.array(
    z.object({
      moduloCodigo: z.string().min(1),
      perfilCodigo: z.string().min(1),
    })
  ).nonempty(),
});
