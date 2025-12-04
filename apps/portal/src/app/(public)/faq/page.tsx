"use client";

import { useEffect, useState } from "react";
import { listFaqPublic } from "@/src/services/faq";
import type { Faq } from "@brportais/prisma";

export default function FaqPublicPage() {
  const [faqs, setFaqs] = useState<Faq[]>([]);

  useEffect(() => {
    listFaqPublic().then((res) => setFaqs(res.faqs as Faq[]));
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Perguntas Frequentes</h1>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.id}
            className="bg-white shadow rounded-md p-4 cursor-pointer"
          >
            <summary className="font-semibold text-lg">
              {faq.pergunta}
            </summary>

            <p className="mt-2 text-gray-700">{faq.resposta}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
