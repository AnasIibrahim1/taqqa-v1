"use client"

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import React, { useState, useEffect } from "react";
import Loader from "@/components/Loader/Loader";
import { CartProvider } from "@/context/CartContext";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [showLoader, setShowLoader] = useState(true);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <div style={{
            minHeight: window.location.pathname === '/sign' || window.location.pathname === '/about' ? "100vh" : "calc(100vh - 180px)", display: "flex", flexDirection: "column", maxWidth: window.location.pathname === '/sign' || window.location.pathname === '/about' ? "100%" : 1400, margin: "0 auto", padding: window.location.pathname === '/sign' || window.location.pathname === '/about' ? "0" : "0 2rem"
          }}>
            {showLoader && <Loader visible={loading} />}
            {children}
          </div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
