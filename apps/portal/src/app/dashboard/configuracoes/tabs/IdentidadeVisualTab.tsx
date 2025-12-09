"use client";

import { useState } from "react";

export default function IdentidadeVisualTab() {
  const [primaryColor, setPrimaryColor] = useState("#0052cc");
  const [secondaryColor, setSecondaryColor] = useState("#0f172a");

  const [logo, setLogo] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLogoFile(file);

    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result as string);
    reader.readAsDataURL(file);
  }

  function salvarConfiguracoes() {
    const formData = new FormData();
    formData.append("primaryColor", primaryColor);
    formData.append("secondaryColor", secondaryColor);

    if (logoFile) formData.append("logo", logoFile);

    // Chamada futura:
    // await fetch("/api/configuracoes/visual", { method: "PUT", body: formData });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

      {/* ====================== */}
      {/*   Upload da Logo       */}
      {/* ====================== */}
      <div className="p-6 border rounded-lg bg-white shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Logo do Portal</h2>

        <div className="flex flex-col items-center gap-4">
          {logo ? (
            <img
              src={logo}
              alt="Logo preview"
              className="h-32 object-contain border p-2 rounded"
            />
          ) : (
            <div className="h-32 w-32 flex items-center justify-center border rounded bg-gray-50 text-gray-500">
              Sem logo
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="block w-full text-sm"
          />
        </div>
      </div>

      {/* ====================== */}
      {/*   Cores do Portal      */}
      {/* ====================== */}
      <div className="p-6 border rounded-lg bg-white shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Cores do Tema</h2>

        <div className="flex flex-col gap-6">

          <div className="flex items-center gap-4">
            <label className="w-40">Cor Primária:</label>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-10 w-16 cursor-pointer"
            />
            <span className="text-sm text-gray-500">{primaryColor}</span>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-40">Cor Secundária:</label>
            <input
              type="color"
              value={secondaryColor}
              onChange={(e) => setSecondaryColor(e.target.value)}
              className="h-10 w-16 cursor-pointer"
            />
            <span className="text-sm text-gray-500">{secondaryColor}</span>
          </div>
        </div>
      </div>

      {/* ====================== */}
      {/*   Preview Final        */}
      {/* ====================== */}
      <div className="p-6 border rounded-lg bg-white shadow-sm lg:col-span-2">
        <h2 className="text-lg font-semibold mb-4">Pré-visualização</h2>

        <div
          className="rounded-lg p-4 text-white"
          style={{ backgroundColor: primaryColor }}
        >
          <h3 className="text-xl font-bold">Título do Portal</h3>
          <p className="mt-2 opacity-90">
            Esta área mostra como as configurações de cores afetarão o portal.
          </p>
        </div>
      </div>

      <div className="lg:col-span-2 flex justify-end">
        <button
          onClick={salvarConfiguracoes}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
        >
          Salvar Configurações
        </button>
      </div>

    </div>
  );
}
