import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

// Art Deco Display Font - Playfair Display
const playfairDisplay = Playfair_Display({
  variable: "--font-art-deco-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

// Art Deco Sans Font - Cormorant Garamond
const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-art-deco-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tâche Élégante - Art Deco Todo Calendar",
  description: "A luxurious Art Deco-inspired task management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${cormorantGaramond.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
