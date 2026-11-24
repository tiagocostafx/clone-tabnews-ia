import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Outfit, Permanent_Marker } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-outfit",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marker",
});

export const metadata: Metadata = {
  title: "GTA VI: Edição Especial Família — Pedido Oficial para Carol",
  description:
    "Um comunicado oficial (e muito carinhoso) sobre o maior lançamento da década.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${bebasNeue.variable} ${permanentMarker.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
