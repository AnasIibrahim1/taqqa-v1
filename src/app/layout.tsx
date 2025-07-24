"use client"

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import React, { useState, createContext } from "react";

export const CartContext = createContext<{ cartCount: number; addToCart: () => void }>({ cartCount: 0, addToCart: () => {} });



export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [cartCount, setCartCount] = useState(0);
  const addToCart = () => setCartCount((c) => c + 1);

  return (
    <html lang="en">
      <body>
        <CartContext.Provider value={{ cartCount, addToCart }}>
          <Header cartCount={cartCount} />
          <div style={{ 
            minHeight: "calc(100vh - 180px)", display: "flex", flexDirection: "column", maxWidth: 1400, margin: "0 auto", padding: "0 2rem"
            
            }}>
            {children}
          </div>
          <Footer />
        </CartContext.Provider>
      </body>
    </html>
  );
}
