"use client";

export default function AdminTopbar() {
  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });

      window.location.href = "/login";
    } catch (err) {
      console.error("Erro ao fazer logout:", err);
    }
  }

  return (
    <header className="admin-topbar">
      <h1 className="admin-topbar-title">Portal Administrativo</h1>

      <button className="admin-topbar-logout" onClick={handleLogout}>
        Sair
      </button>
    </header>
  );
}
