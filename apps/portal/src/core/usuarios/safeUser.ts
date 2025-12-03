export function safeUser(u: any) {
    if (!u) return null;
    const { senhaHash, ...rest } = u;
    return rest;
  }
  