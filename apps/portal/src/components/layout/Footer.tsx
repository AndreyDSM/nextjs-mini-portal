export default function Footer({ clienteId }: { clienteId: string | null }) {
    return (
      <footer>
        <div className="footer-top">
          <div className="footer-col">
            <h4>Portal</h4>
            <ul>
              <li><a href="/despesas">Despesas</a></li>
              <li><a href="/licitacoes">Licitações</a></li>
              <li><a href="/transparencia">Transparência</a></li>
            </ul>
          </div>
  
          <div className="footer-col">
            <h4>Serviços</h4>
            <ul>
              <li><a href="/ouvidoria">Ouvidoria</a></li>
              <li><a href="/esic">e-SIC</a></li>
            </ul>
          </div>
        </div>
  
        <div className="footer-bottom">
          © {new Date().getFullYear()} — Portal da Transparência
        </div>
      </footer>
    );
  }
  