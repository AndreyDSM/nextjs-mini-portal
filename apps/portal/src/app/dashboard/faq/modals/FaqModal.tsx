"use client";

interface Props {
  editing: boolean;
  form: {
    pergunta: string;
    resposta: string;
    ativa: boolean;
  };
  setForm: (value: any) => void;
  onSubmit: () => void;
  onClose: () => void;
}

export function FaqModal({ editing, form, setForm, onSubmit, onClose }: Props) {
  return (
    <div className="faq-modal-content">
      <h2 className="faq-modal-title">
        {editing ? "Editar FAQ" : "Nova FAQ"}
      </h2>

      <div className="faq-modal-body">

        <div className="faq-field">
          <label className="faq-label">Pergunta</label>
          <input
            className="faq-input"
            placeholder="Digite a pergunta"
            value={form.pergunta}
            onChange={(e) => setForm({ ...form, pergunta: e.target.value })}
          />
        </div>

        <div className="faq-field">
          <label className="faq-label">Resposta</label>
          <textarea
            className="faq-textarea"
            placeholder="Digite a resposta"
            rows={6}
            value={form.resposta}
            onChange={(e) => setForm({ ...form, resposta: e.target.value })}
          />
        </div>

        <label className="faq-checkbox">
          <input
            type="checkbox"
            checked={form.ativa}
            onChange={(e) => setForm({ ...form, ativa: e.target.checked })}
          />
          Ativa?
        </label>
      </div>

      <div className="faq-modal-actions">
        <button className="faq-btn-secondary" onClick={onClose}>
          Cancelar
        </button>

        <button className="faq-btn-primary" onClick={onSubmit}>
          Salvar
        </button>
      </div>
    </div>
  );
}
