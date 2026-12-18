import type { Metadata } from "next";
import { Archivo, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CENTIA Collection — Premium or Nothing | Contemporary Luxury Apparel",
  description:
    "Redefining contemporary wardrobe luxury. Explore CENTIA Collection ready-to-wear tailoring, silk dresses, architectural outerwear, and modern knitwear.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#ffffff] text-[#0e0e0e] font-sans selection:bg-[#0e0e0e] selection:text-[#f7f6f4]">
        {children}
      </body>
    </html>
  );
}
