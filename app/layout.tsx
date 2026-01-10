import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./common/Header";
import Footer from "./common/Footer";
import { AuthProvider } from "./context/AuthContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "PDFCraft - Professional PDF Tools for Modern Workflows",
  description: "Transform your document workflow with PDFCraft's comprehensive suite of professional PDF tools. Built for precision, speed, and reliability.",
  keywords: "PDF tools, PDF editor, PDF converter, document management, professional PDF software, PDFCraft",
  authors: [{ name: "PDFCraft Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "PDFCraft - Professional PDF Tools for Modern Workflows",
    description: "Transform your document workflow with professional precision. The ultimate PDF toolkit for modern professionals.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ 
          margin: 0, 
          padding: 0, 
          fontFamily: 'var(--font-inter), system-ui, -apple-system, sans-serif',
          fontOpticalSizing: 'auto'
        }}
      >
        <AuthProvider>
          <Header />
          <main>
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
