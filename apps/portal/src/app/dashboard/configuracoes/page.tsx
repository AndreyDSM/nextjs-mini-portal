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
      <Tabs defaultValue="visual" className="w-full">
        
        {/* Menu de abas */}
        <TabsList className="flex flex-wrap gap-2 mb-4 bg-transparent p-0 h-auto border-b">
          <TabsTrigger value="institucional">Dados Institucionais</TabsTrigger>
          <TabsTrigger value="visual">Identidade Visual</TabsTrigger>
          <TabsTrigger value="acessibilidade">Acessibilidade</TabsTrigger>
          <TabsTrigger value="portal">Portal Público</TabsTrigger>
          <TabsTrigger value="faleconosco">Fale Conosco</TabsTrigger>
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
