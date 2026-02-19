import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Follow the Money — Global Aid Flows",
  description: "Interaktive Visualisierung globaler Entwicklungshilfe-Geldflüsse. Wer gibt wem wieviel?",
  openGraph: {
    title: "Follow the Money — Global Aid Flows",
    description: "Interaktive Visualisierung globaler Entwicklungshilfe-Geldflüsse",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="dark">
      <body className={`${inter.className} bg-gray-950 text-gray-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
