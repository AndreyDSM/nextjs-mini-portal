"use client";

import "./style.css";
import { useEffect, useState } from "react";

import {
  listFaqsAdmin,
  createFaq,
  updateFaq,
  deleteFaq,
} from "@/src/services/faq";

import { Modal } from "@/src/components/ui/Modal";
import { FaqModal } from "./modals/FaqModal";
import { DeleteConfirmModal } from "./modals/DeleteConfirmModal";
import { useToast } from "@/src/components/ui/toast/ToastProvider"; // ✅ TOAST
import type { Faq } from "@brportais/prisma";

export default function FaqAdminPage() {
  const { showToast } = useToast(); // ✅ Inicializa toast

  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Faq | null>(null);

  const [form, setForm] = useState({
    pergunta: "",
    resposta: "",
    ativa: true,
  });

  async function loadFaqs() {
    try {
      setLoading(true);
      const data = await listFaqsAdmin();
      setFaqs(data.faqs as Faq[]);
    } catch (err) {
      console.error(err);
      showToast("Erro ao carregar FAQs.", "error"); // ❌ Erro ao carregar
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFaqs();
  }, []);

  function openCreate() {
    setEditing(null);
    setForm({ pergunta: "", resposta: "", ativa: true });
    setModalOpen(true);
  }

  function openEdit(item: Faq) {
    setEditing(item);
    setForm({
      pergunta: item.pergunta,
      resposta: item.resposta,
      ativa: item.ativa ?? true,
    });
    setModalOpen(true);
  }

  async function handleSubmit() {
    try {
      let result;
  
      if (editing) {
        const res = await updateFaq(editing.id, form);
        result = res;
      } else {
        const res = await createFaq(form);
        result = res;
      }
  
      // ❌ Se o backend retornar sucesso: false → mostrar erro
      if (!result.sucesso) {
        showToast(result.mensagem || "Erro ao salvar FAQ.", "error");
        return;
      }
  
      // ✅ Sucesso real
      showToast(
        editing ? "FAQ atualizada com sucesso!" : "FAQ criada com sucesso!",
        "success"
      );
  
      setModalOpen(false);
      loadFaqs();
  
    } catch (err) {
      console.error(err);
      showToast("Erro inesperado ao salvar FAQ.", "error");
    }
  }
  
  // --- Modal Delete ---
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState("");

  function openDeleteModal(faq: Faq) {
    setDeleteId(faq.id);
    setDeleteName(faq.pergunta);
  }

  async function confirmDelete() {
    if (!deleteId) return;

    try {
      await deleteFaq(deleteId);
      showToast("FAQ excluída com sucesso!", "success"); // 🎉
      loadFaqs();
    } catch (err) {
      console.error(err);
      showToast("Erro ao excluir FAQ.", "error"); // ❌
    }

    setDeleteId(null);
  }

  return (
    <div className="faq-admin-container">
      <div className="faq-header">
        <h1 className="faq-title">Gerenciar FAQs</h1>

        <button onClick={openCreate} className="btn-nova-faq">
          Nova FAQ
        </button>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <table className="faq-table">
          <thead>
            <tr>
              <th>Pergunta</th>
              <th>Ativa</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {faqs.map((faq) => (
              <tr key={faq.id}>
                <td>{faq.pergunta}</td>
                <td>{faq.ativa ? "Sim" : "Não"}</td>

                <td className="faq-actions">
                  <button onClick={() => openEdit(faq)}>Editar</button>
                  <button onClick={() => openDeleteModal(faq)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal de Confirmação de Exclusão */}
      {deleteId && (
        <Modal open={true} onClose={() => setDeleteId(null)}>
          <DeleteConfirmModal
            pergunta={deleteName}
            onClose={() => setDeleteId(null)}
            onConfirm={confirmDelete}
          />
        </Modal>
      )}

      {/* Modal de Criar/Editar */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <FaqModal
          editing={!!editing}
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
          onClose={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
