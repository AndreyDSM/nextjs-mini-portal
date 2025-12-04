export default function Footer({ clienteId }: { clienteId: string | null }) {
  return (
    <footer id="rodape">
      <div className="footer-top footer-grid-3">

        {/* COLUNA 1 — LOGO + REDES */}
        <div className="footer-col footer-logo-col">
        <a href="/"><img 
            src="/prefeitura_imperatriz_branco.png" 
            alt="Prefeitura Municipal" 
            className="footer-logo"
            />
        </a>
          

          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <img src="icons/redes_sociais/facebook.svg" alt="Facebook" />
            </a>
            <a href="#" aria-label="Instagram">
              <img src="icons/redes_sociais/instagram.svg" alt="Instagram" />
            </a>
            <a href="#" aria-label="Twitter/X">
              <img src="icons/redes_sociais/x.svg" alt="Twitter" />
            </a>
          </div>
        </div>

        {/* COLUNA 2 — Fale Conosco (coluna maior) */}
        <div className="footer-col footer-contact-col">
          <div className="footer-contact">

            <div className="contact-item">
              <span className="contact-icon">
                <img src="icons/fale_conosco/location.svg" alt="Endereço" />
              </span>
              <span className="contact-text">
                Praça Municipal, 123 -
                Centro — Imperatriz/MA
              </span>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <img src="icons/fale_conosco/phone.svg" alt="Telefone" />
              </span>
              <span className="contact-text">
                (99) 3333-0000
              </span>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <img src="icons/fale_conosco/mail.svg" alt="E-mail" />
              </span>
              <span className="contact-text">
                atendimento@imperatriz.ma.gov.br
              </span>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <img src="icons/fale_conosco/clock.svg" alt="Horário" />
              </span>
              <span className="contact-text">
                Seg–Sex: 08h às 17h
              </span>
            </div>

          </div>
        </div>

        {/* COLUNA 3 — Links Gerais */}
        <div className="footer-col">
          <h4>Links Principais</h4>
          <ul>
            <li><a href="/despesas">Despesas</a></li>
            <li><a href="/licitacoes">Licitações</a></li>
            <li><a href="/transparencia">Transparência</a></li>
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
