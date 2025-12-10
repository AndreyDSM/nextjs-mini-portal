export default function Header({ clienteId }: { clienteId: string | null }) {
    return (
      <header className="site-header">
        <div className="portal-container flex items-center justify-between">
          <div className="logo">
            
          <a href="/"><img 
            src="/prefeitura_imperatriz.png" 
            alt="Prefeitura Municipal" 
            className="footer-logo"
            />
            </a>
          </div>
  
          <nav>
          <div className="footer-col footer-logo-col">
          <div className="footer-social">
          <a href="/esic" className="btn-esic">
                Acessar e-SIC
              </a>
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
  