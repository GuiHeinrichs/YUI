import "./globals.css";
import React from "react";
import { ThemeProvider } from "../components/ThemeProvider";
import { CartProvider } from "../context/CartContext";
import { Navbar } from "../components/Navbar";
import { Metadata } from "next";
import { CartDrawer } from "../components/CartDrawer";
import { Footer } from "../components/Footer";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YUI Coffee",
  description: "Experiência moderna para amantes de café.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`min-h-dvh text-neutral-900 dark:text-neutral-100 antialiased selection:bg-cafe-500/30 ${inter.variable} font-sans`}
      >
        <ThemeProvider>
          <CartProvider>
            <Navbar />
            <main className="mx-auto max-w-5xl px-4 pt-6">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
