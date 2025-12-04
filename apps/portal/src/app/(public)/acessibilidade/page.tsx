"use client";

import {
  FiMoon,
  FiSun,
  FiPlus,
  FiMinus,
  FiUnderline,
  FiType,
  FiBookOpen,
  FiGrid,
  FiMousePointer,
  FiRefreshCw
} from "react-icons/fi";

export default function AcessibilidadePage() {
  return (
    <div className="page-content">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Acessibilidade no Portal da Transparência
      </h1>

      <p className="text-gray-700 leading-relaxed mb-6">
        Este portal segue as recomendações do <strong>eMAG (Modelo de Acessibilidade em Governo Eletrônico)</strong>, da <strong>WCAG 2.1</strong> 
        e os requisitos do <strong>Decreto nº 5.296/2004</strong>, garantindo que todas as pessoas — incluindo pessoas com deficiência 
        visual, motora, auditiva ou cognitiva — possam acessar as informações públicas deste site.
      </p>

      <p className="text-gray-700 leading-relaxed mb-10">
        Para facilitar a navegação, disponibilizamos uma barra de acessibilidade no topo do Portal. 
        Abaixo você encontra a explicação de cada ferramenta disponível:
      </p>

      {/* LISTA DE RECURSOS */}
      <div className="space-y-6">

        {/* CONTRASTE */}
        <Feature 
          icon={<FiMoon size={26} />} 
          title="Alto Contraste"
          description="Ativa cores com maior contraste e legibilidade para pessoas com baixa visão ou sensibilidade a cores."
        />

        {/* DIMINUIR FONTE */}
        <Feature 
          icon={<FiMinus size={26} />} 
          title="Diminuir Fonte"
          description="Reduz gradualmente o tamanho da fonte para adaptação visual."
        />

        {/* AUMENTAR FONTE */}
        <Feature 
          icon={<FiPlus size={26} />} 
          title="Aumentar Fonte"
          description="Aumenta o tamanho dos textos de todo o portal, melhorando a leitura para pessoas com baixa visão."
        />

        {/* TONS DE CINZA */}
        <Feature 
          icon={<FiGrid size={26} />} 
          title="Tons de Cinza"
          description="Remove as cores da página, auxiliando pessoas com daltonismo e sensibilidade a cores intensas."
        />

        {/* SUBLINHAR LINKS */}
        <Feature 
          icon={<FiUnderline size={26} />} 
          title="Sublinhar Links"
          description="Sublinha todos os links da página, facilitando sua identificação durante a navegação."
        />

        {/* ESPAÇAMENTO */}
        <Feature 
          icon={<FiType size={26} />} 
          title="Aumentar Espaçamento do Texto"
          description="Aumenta o espaçamento entre linhas e letras, auxiliando pessoas com dislexia ou dificuldades de leitura."
        />

        {/* MODO LEITURA */}
        <Feature 
          icon={<FiBookOpen size={26} />} 
          title="Modo Leitura"
          description="Remove imagens e elementos visuais distrativos, deixando a página mais limpa para facilitar a concentração durante a leitura."
        />

        {/* CURSOR AMPLIADO */}
        <Feature 
          icon={<FiMousePointer size={26} />} 
          title="Cursor Ampliado"
          description="Ativa um cursor maior e mais visível, ideal para pessoas com dificuldades motoras ou baixa visão."
        />

        {/* RESET */}
        <Feature 
          icon={<FiRefreshCw size={26} />} 
          title="Restaurar Padrões"
          description="Remove todas as personalizações aplicadas, retornando à visualização padrão do portal."
        />

      </div>

      {/* SEÇÃO LEGAL */}
      <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold text-blue-700 mb-4">Base Legal e Normas Atendidas</h2>

        <ul className="list-disc pl-6 text-gray-700 leading-relaxed space-y-2">
          <li>
            <strong>Lei nº 12.527/2011</strong> — Lei de Acesso à Informação (LAI)
          </li>
          <li>
            <strong>Decreto nº 5.296/2004</strong> — Acessibilidade digital como obrigatoriedade para sites governamentais
          </li>
          <li>
            <strong>eMAG – Modelo de Acessibilidade em Governo Eletrônico</strong> — Padrão obrigatório para órgãos públicos federais e recomendado para estados e municípios
          </li>
          <li>
            <strong>WCAG 2.1 – Web Content Accessibility Guidelines</strong> — Normas internacionais de acessibilidade
          </li>
          <li>
            <strong>Conformidade com TCE/TCU</strong> — Portal preparado para auditorias de transparência e acessibilidade
          </li>
        </ul>
      </div>

      <p className="mt-10 text-gray-700 text-sm">
        Caso encontre alguma barreira de acesso ou tenha sugestões de melhoria, entre em contato conosco 
        pela página de <a href="/ouvidoria" className="text-blue-600 underline">Ouvidoria</a>.
      </p>
    </div>
  );
}


/* COMPONENTE INTERNO */
function Feature({
  icon,
  title,
  description
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
      <div className="p-2 bg-blue-100 rounded-md text-blue-700">
        {icon}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
