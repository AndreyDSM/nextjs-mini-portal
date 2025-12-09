"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs/tabs";
import IdentidadeVisualTab from "./tabs/IdentidadeVisualTab";
import DadosInstitucionaisTab from "./tabs/DadosInstitucionaisTab";
import FaleConoscoTab from "./tabs/FaleConoscoTab";

export default function ConfiguracoesPage() {
  return (
    <div className="p-1 w-full">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Configurações do Portal</h1>
        <p className="text-muted-foreground">
          Configure informações institucionais, identidade visual, acessibilidade e contato.
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="institucional" className="w-full">

        {/* Menu de abas */}
        <TabsList className="flex gap-2 border-b border-gray-300 pb-2 bg-transparent">

          <TabsTrigger
            value="institucional"
            className="px-3 py-1.5 text-sm font-medium text-gray-700 rounded-md 
             data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 
             data-[state=active]:font-semibold data-[state=active]:shadow-sm
             hover:bg-gray-100 transition"
          >
            Dados Institucionais
          </TabsTrigger>
          |
          <TabsTrigger
            value="visual"
            className="px-3 py-1.5 text-sm font-medium text-gray-700 rounded-md 
             data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 
             data-[state=active]:font-semibold data-[state=active]:shadow-sm
             hover:bg-gray-100 transition"
          >
            Identidade Visual
          </TabsTrigger>
          |
          <TabsTrigger
            value="acessibilidade"
            className="px-3 py-1.5 text-sm font-medium text-gray-700 rounded-md 
             data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 
             data-[state=active]:font-semibold data-[state=active]:shadow-sm
             hover:bg-gray-100 transition"
          >
            Acessibilidade
          </TabsTrigger>
          |
          <TabsTrigger
            value="portal"
            className="px-3 py-1.5 text-sm font-medium text-gray-700 rounded-md 
             data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 
             data-[state=active]:font-semibold data-[state=active]:shadow-sm
             hover:bg-gray-100 transition"
          >
            Portal Público
          </TabsTrigger>
          |
          <TabsTrigger
            value="faleconosco"
            className="px-3 py-1.5 text-sm font-medium text-gray-700 rounded-md 
             data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 
             data-[state=active]:font-semibold data-[state=active]:shadow-sm
             hover:bg-gray-100 transition"
          >
            Fale Conosco
          </TabsTrigger>

        </TabsList>


        {/* Conteúdos das ABAS */}
        <TabsContent value="visual">
          <IdentidadeVisualTab />
        </TabsContent>

        <TabsContent value="institucional">
          <DadosInstitucionaisTab />
        </TabsContent>

        <TabsContent value="faleconosco">
          <FaleConoscoTab />
        </TabsContent>

        <TabsContent value="acessibilidade">
          <p>Configurações futuras…</p>
        </TabsContent>

        <TabsContent value="portal">
          <p>Configurações gerais do portal público…</p>
        </TabsContent>

      </Tabs>

    </div>
  );
}
