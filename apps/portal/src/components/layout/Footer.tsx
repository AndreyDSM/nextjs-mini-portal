import { getPublicEndereco, getPublicFaleConosco } from "@/src/services/publicConfigs";
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react";

export default async function Footer({ clienteId }: { clienteId: string | null }) {
  let endereco = null;
  let fale = null;

  if (clienteId) {
    const resEnd = await getPublicEndereco(clienteId);
    const resFale = await getPublicFaleConosco(clienteId);

    endereco = resEnd?.endereco ?? null;
    fale = resFale?.config ?? null;
  }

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

        {/* COLUNA 2 — Fale Conosco */}
        <div className="footer-col footer-contact-col">
          <div className="footer-contact">

            {/* ENDEREÇO */}
            <div className="contact-item">
              <span className="contact-icon">
                <img src="/icons/fale_conosco/location.svg" alt="Endereço" />
              </span>
              <span className="contact-text">
                {endereco
                  ? `${endereco.logradouro}, ${endereco.numero} - ${endereco.bairro} — ${endereco.cidade}/${endereco.estado}`
                  : "Endereço não informado"}
              </span>
            </div>

            {/* TELEFONE */}
            {fale?.telefones?.length ? (
              fale.telefones.map((tel: { numero: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; tipo: string; }, i: Key | null | undefined) => (
                <div key={i} className="contact-item">
                  <span className="contact-icon">
                    <img src="/icons/fale_conosco/phone.svg" alt="Telefone" />
                  </span>
                  <span className="contact-text">
                    {tel.numero}
                  </span>
                </div>
              ))
            ) : (
              <div className="contact-item">
                <span className="contact-icon">
                  <img src="/icons/fale_conosco/phone.svg" alt="Telefone" />
                </span>
                <span className="contact-text">Telefone não informado</span>
              </div>
            )}


            {/* EMAIL */}
            <div className="contact-item">
              <span className="contact-icon">
                <img src="/icons/fale_conosco/mail.svg" alt="E-mail" />
              </span>
              <span className="contact-text">
                {fale?.email || "E-mail não informado"}
              </span>
            </div>

            {/* HORÁRIO */}
            <div className="contact-item">
              <span className="contact-icon">
                <img src="/icons/fale_conosco/clock.svg" alt="Horário" />
              </span>
              <span className="contact-text">
                {fale?.horarioAtendimento || "Horário não informado"}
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
