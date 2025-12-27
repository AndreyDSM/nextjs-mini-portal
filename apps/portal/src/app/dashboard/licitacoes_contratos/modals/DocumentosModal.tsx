export function DocumentosModal({ processo, onClose }: any) {
    return (
      <div className="modal-form">
        <h2>Documentos</h2>
  
        {processo.documentos.length === 0 && (
          <p>Nenhum documento anexado.</p>
        )}
  
        <ul>
          {processo.documentos.map((d: any) => (
            <li key={d.id}>
              <a href={d.urlPublica} target="_blank">
                {d.tipo} — {d.descricao}
              </a>
            </li>
          ))}
        </ul>
  
        <button onClick={onClose}>Fechar</button>
      </div>
    );
  }
  