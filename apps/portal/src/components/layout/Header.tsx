type HeaderProps = {
  tenant: {
    nome: string;
    logoUrl: string | null;
    modulos: { modulo: { nome: string } }[];
  } | null;
};


export default function Header({ tenant }: HeaderProps) {
  const modulos = tenant?.modulos?.map((m: { modulo: { nome: any; }; }) => m.modulo.nome) ?? [];
  const possuiESIC = modulos.includes("ESIC");

  return (
    <header className="site-header">
      <div className="portal-container flex items-center justify-between">
        
        {/* LOGO */}
        <div className="logo">
          <a href="/">
            <img
              src={tenant?.logoUrl || "/logo-default.png"}
              alt={tenant?.nome || "Portal da Transparência"}
              className="footer-logo"
            />
          </a>
        </div>

        {/* NAV */}
        <nav>
          <div className="footer-col footer-logo-col">
            <div className="footer-social">

              {/* BOTÃO ESIC — CONDICIONAL */}
              {possuiESIC && (
                <a href="/esic" className="btn-esic">
                  Acessar e-SIC
                </a>
              )}

              <a href="#"><img src="/icons/redes_sociais/facebook.svg" /></a>
              <a href="#"><img src="/icons/redes_sociais/instagram.svg" /></a>
              <a href="#"><img src="/icons/redes_sociais/x.svg" /></a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
