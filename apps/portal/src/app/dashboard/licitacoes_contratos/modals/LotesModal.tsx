export function LotesModal({ processo, onClose }: any) {
    return (
      <div className="modal-form">
        <h2>Lotes</h2>
  
        {processo.lotes.length === 0 && <p>Nenhum lote cadastrado.</p>}
  
        <ul>
          {processo.lotes.map((l: any) => (
            <li key={l.id}>
              <strong>Lote {l.numero}</strong> — {l.descricao}
            </li>
          ))}
        </ul>
  
        <button onClick={onClose}>Fechar</button>
      </div>
    );
  }
  