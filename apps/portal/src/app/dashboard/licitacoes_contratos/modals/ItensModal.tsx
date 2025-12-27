export function ItensModal({ processo, onClose }: any) {
    return (
      <div className="modal-form">
        <h2>Itens</h2>
  
        {processo.itens.length === 0 && <p>Nenhum item cadastrado.</p>}
  
        <table className="table">
          <thead>
            <tr>
              <th>Descrição</th>
              <th>Qtd</th>
              <th>Unidade</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {processo.itens.map((i: any) => (
              <tr key={i.id}>
                <td>{i.descricao}</td>
                <td>{i.quantidade}</td>
                <td>{i.unidade}</td>
                <td>R$ {i.valorEstimado}</td>
              </tr>
            ))}
          </tbody>
        </table>
  
        <button onClick={onClose}>Fechar</button>
      </div>
    );
  }
  