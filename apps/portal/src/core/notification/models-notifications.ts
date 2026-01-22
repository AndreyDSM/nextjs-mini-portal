type BaseEmailParams = {
  title: string;
  content: string;
};

const baseEmailTemplate = ({ title, content }: BaseEmailParams) => `
<html xmlns="http://www.w3.org/1999/xhtml" lang="pt-BR">
  <head>
    <style type="text/css">
      body {
        margin: 0;
        background: #ffffff;
        font-family: Roboto, Arial, sans-serif;
        color: #444;
      }

      .container {
        max-width: 600px;
        margin: auto;
        padding-top: 50px;
      }

      .card {
        border: 1px solid #d6d6d6;
        border-radius: 5px;
        background-color: #fff;
        padding: 25px 35px;
        font-size: 14px;
        line-height: 140%;
      }

      .title {
        text-align: center;
        font-size: x-large;
        font-weight: 500;
      }

      .ticket-container {
        background: #e7e7e7;
        padding: 16px;
        border-left: 4px solid #b5b5b5;
        margin-top: 10px;
      }

      footer {
        text-align: center;
        color: #666;
        margin-top: 20px;
      }

      footer a {
        color: #666;
        text-decoration: none;
      }
    </style>
  </head>

  <body>
    <center>
      <div class="container">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td class="card">
              <p class="title">${title}</p>
              ${content}
            </td>
          </tr>
        </table>

        <footer>
          <p>
            <a href="#" target="_blank">BrPortais</a>
            &copy; ${new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </center>
  </body>
</html>
`;

export const emailBodies = {
  chamado: {
    novo_chamado: ({
      titulo,
      descricao,
      tipo,
      prioridade,
    }: {
      titulo: string;
      descricao: string;
      tipo?: string;
      prioridade?: string;
    }) =>
      baseEmailTemplate({
        title: "Novo chamado cadastrado",
        content: `
          <div class="ticket-container">
            <h2>${titulo}</h2>
            <p>${descricao.length > 120 ? descricao.slice(0, 120) + "..." : descricao}</p>
          </div>

          <p>Mais detalhes:</p>
          <p style="font-size: small; margin: 0">Prioridade: ${prioridade ?? "-"}</p>
          <p style="font-size: small; margin: 0">Tipo: ${tipo ?? "-"}</p>
        `,
      }),
    nova_mensagem: ({ titulo, mensagem }: { titulo: string; mensagem: string }) =>
      baseEmailTemplate({
        title: "Nova resposta de chamado cadastrada",
        content: `
          <div class="ticket-container">
            <p>${mensagem.length > 120 ? mensagem.slice(0, 120) + "..." : mensagem}</p>
          </div>
          <p>Chamado: ${titulo}</p>
        `,
      }),
    atualizacao_status: ({ titulo, status }: { titulo: string; status: string }) =>
      baseEmailTemplate({
        title: "Status de chamado atualizado para:",
        content: `
          <div class="ticket-container">
            <p>${status.replaceAll("_", " ")}</p>
          </div>

          <p>Chamado: ${titulo}</p>
        `,
      }),
  },
};
