import "../styles/tailwind.css";
import "../styles/base.css";
import "../styles/theme.css";
import "../styles/dashboard.css";

import { Providers } from "./Providers";
import VLibras from "@/src/components/layout/VLibras";

export const metadata = {
  title: "Portal Transparência",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="bg-white text-gray-900">
        <VLibras />

        <Providers>
          <main id="conteudo-principal" className="min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
