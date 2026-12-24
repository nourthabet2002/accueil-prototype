import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dispositifs médicaux à usage unique | Prototype",
  description:
    "Prototype de page d'accueil pour un fabricant marocain de dispositifs médicaux. Données fictives.",
  // Prototype : on demande aux moteurs de recherche de ne pas référencer le site.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
