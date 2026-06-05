import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zahid Fabric | Premium Fabrics & Boutique Collection",
  description: "Zahid Fabric is a trusted boutique and fabric store offering premium quality fabrics, stitched and unstitched dresses, and elegant fashion collections for customers seeking quality and style. Premium Fabrics, Timeless Elegance.",
  keywords: "Zahid Fabric, premium fabrics, boutique dresses, unstitched suits, stitched suits, lawn collection, cotton collection, linen collection",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}


