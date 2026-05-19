import type { Metadata } from "next";
import "./globals.css";
import LayoutShell from "./components/LayoutShell";

export const metadata: Metadata = {
  title: "Plataforma HERO",
  description:
    "Plataforma HERO",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-[#F3F3F3]">
        <LayoutShell>
          {children}
        </LayoutShell>
      </body>
    </html>
  );
}