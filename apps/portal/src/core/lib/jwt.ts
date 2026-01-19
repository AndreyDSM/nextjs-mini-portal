import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET as string;

export type AuthTokenPayload = {
  sub: string;
  perfil: string;
  clienteId: string | null;
  modulos: {
    modulo: string;
    perfil: string;
  }[];
};

export function gerarToken(payload: any) {
  return jwt.sign(payload, SECRET, {
    expiresIn: "1d",
  });
}

export function validarToken(token: string) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}
