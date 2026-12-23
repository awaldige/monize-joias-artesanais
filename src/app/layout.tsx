
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Monize Joias Artesanais | Elegância e Delicadeza",
    template: "%s | Monize Joias Artesanais",
  },

  description:
    "Conheça a Monize Joias Artesanais. Uma coleção demonstrativa de joias que celebra a elegância, a delicadeza e a beleza dos detalhes.",

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },

  applicationName: "Monize Joias Artesanais",

  keywords: [
    "Monize Joias Artesanais",
    "joias artesanais",
    "acessórios femininos",
    "colares",
    "brincos",
    "pulseiras",
    "anéis",
    "elegância",
    "delicadeza",
  ],

  authors: [
    {
      name: "AW TECHNOLOGY",
    },
  ],

  creator: "AW TECHNOLOGY",

  openGraph: {
    title: "Monize Joias Artesanais | Elegância e Delicadeza",
    description:
      "Descubra uma coleção de joias que valoriza a beleza dos detalhes e a personalidade de cada peça.",
    siteName: "Monize Joias Artesanais",
    locale: "pt_BR",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
