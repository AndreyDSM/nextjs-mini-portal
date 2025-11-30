import jwt from "jsonwebtoken";

const SECRET = (process.env.JWT_SECRET || "changeme") as jwt.Secret;

// Agora o TS aceita:
const EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? "1d") as jwt.SignOptions["expiresIn"];

export interface Claims {
  sub: string;
  perfil: string;
  clienteId: string | null;
  modulos: string[];
}

export function gerarToken(claims: Claims): string {
  return jwt.sign(
    claims,
    SECRET as jwt.Secret,
    {
      expiresIn: EXPIRES_IN,
    }
  );
}

export function validarToken(token: string): Claims | null {
  try {
    return jwt.verify(token, SECRET) as Claims;
  } catch {
    return null;
  }
}
