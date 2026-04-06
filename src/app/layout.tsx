import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EndüstriPro | Endüstriyel Boru Montajı ve Kaynak Çözümleri",
  description: "Büyük ölçekli endüstriyel projeler için güvenilir, sertifikalı ve deneyimli ekip.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
