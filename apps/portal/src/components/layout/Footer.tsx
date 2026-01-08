import {
  getPublicEndereco,
  getPublicFaleConosco,
} from "@/services/publicConfigs";

type TenantFooter = {
  id: string;
  nome: string;
  logoUrl?: string | null;
  modulos?: { modulo: { nome: string } }[];
};


export default async function Footer({ tenant }: { tenant: TenantFooter | null }) {
  const clienteId = tenant?.id ?? null;

  const modulos = tenant?.modulos?.map((m) => m.modulo.nome) ?? [];
  const possuiESIC = modulos.includes("ESIC");

  const endereco = clienteId
    ? (await getPublicEndereco(clienteId))?.endereco ?? null
    : null;

  const fale = clienteId
    ? (await getPublicFaleConosco(clienteId))?.config ?? null
    : null;

  return (
    <footer id="rodape">
      <div className="footer-top footer-grid-3">

        {/* COLUNA 1 — LOGO */}
        <div className="footer-col footer-logo-col">
          <a href="/">
            <img
              src={tenant?.logoUrl || "/logo-default-branco.png"}
              alt={tenant?.nome || "Portal da Transparência"}
              className="footer-logo"
            />
          </a>

          <div className="footer-social">
            <a href="#"><img src="/icons/redes_sociais/facebook.svg" /></a>
            <a href="#"><img src="/icons/redes_sociais/instagram.svg" /></a>
            <a href="#"><img src="/icons/redes_sociais/x.svg" /></a>
          </div>
        </div>

        {/* COLUNA 2 — Contatos */}
        <div className="footer-col footer-contact-col">
          <div className="footer-contact">

            {/* ENDEREÇO */}
            <div className="contact-item">
              <img src="/icons/fale_conosco/location.svg" />
              <span>
                {endereco
                  ? `${endereco.logradouro}, ${endereco.numero} - ${endereco.bairro} — ${endereco.cidade}/${endereco.estado}`
                  : "Endereço não informado"}
              </span>
            </div>

            {/* TELEFONES */}
            {fale?.telefones?.length ? (
              fale.telefones.map((tel: any, i: number) => (
                <div key={i} className="contact-item">
                  <img src="/icons/fale_conosco/phone.svg" />
                  <span>{tel.numero}</span>
                </div>
              ))
            ) : (
              <div className="contact-item">
                <img src="/icons/fale_conosco/phone.svg" />
                <span>Telefone não informado</span>
              </div>
            )}

            {/* EMAIL */}
            <div className="contact-item">
              <img src="/icons/fale_conosco/mail.svg" />
              <span>{fale?.email || "E-mail não informado"}</span>
            </div>

            {/* HORÁRIO */}
            <div className="contact-item">
              <img src="/icons/fale_conosco/clock.svg" />
              <span>{fale?.horarioAtendimento || "Horário não informado"}</span>
            </div>
          </div>
        </div>

        {/* COLUNA 3 — Links / ESIC */}
        <div className="footer-col">
          {possuiESIC ? (
            <>
              <h4>Serviço ao Cidadão</h4>
              <span>
                Acompanhe pedidos de informação, envie novas solicitações e veja respostas.
              </span>

              <a href="/esic" className="btn-esic">
                Acessar e-SIC
              </a>
            </>
          ) : (
            <>
              <h4>Links Principais</h4>
              <ul>
                <li><a href="/despesas">Despesas</a></li>
                <li><a href="/licitacoes">Licitações</a></li>
                <li><a href="/transparencia">Transparência</a></li>
                <li><a href="/ouvidoria">Ouvidoria</a></li>
              </ul>
            </>
          )}
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} — Portal da Transparência
      </div>
    </footer>
  );
}
