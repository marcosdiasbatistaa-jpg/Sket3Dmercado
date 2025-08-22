import "./globals.css";

export const metadata = {
  title: "Sket3D",
  description: "Loja de modelos SketchUp com Mercado Pago",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}