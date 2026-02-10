import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header/Header";
import '@fortawesome/fontawesome-free/css/all.min.css'
import { Anek_Telugu, Montserrat, Meow_Script } from "next/font/google";
import Footer from "@/components/footer/Footer";

const anekTelugu = Anek_Telugu({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-anek",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: [
    "100", "200", "300", "400", "500",
    "600", "700", "800", "900"
  ],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const fontWriter = Meow_Script({
  subsets: ['latin'],
  weight: '400', // único peso disponível
  variable: '--font-meow_Script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Marcos Matheus Fotógrafo",
  description: "Transformando seus momentos em arte, eternizando, fotografando...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`${anekTelugu.variable} ${montserrat.variable} ${fontWriter.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
