import "../styles/tailwind.css";

export const metadata = {
  title: "Portal Transparência",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
