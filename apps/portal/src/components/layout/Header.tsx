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
            <a href="/despesas">Despesas</a>
            <a href="/licitacoes">Licitações</a>
            <a href="/transparencia">Transparência</a>
          </nav>
        </div>
      </header>
    );
  }
  