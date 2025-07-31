"use client"

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import React, { useState, useEffect } from "react";
import Loader from "@/components/Loader/Loader";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ToastProvider } from "@/components/Toast/ToastContainer";
import { UserProvider } from "@/context/UserContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { usePathname } from "next/navigation";
import "@/utils/setupTestData";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [showLoader, setShowLoader] = useState(true);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en">
      <style>{`
        @media (max-width: 600px) {
          html, body, h1, h2, h3, h4, h5, h6, p, div, span, a, button, input, label {
            font-size: 17px !important;
          }
        }
      `}</style>
      <body>
        <LanguageProvider>
          <CartProvider>
            <WishlistProvider>
              <UserProvider>
              <ToastProvider>
                <Header />
                <div style={{
                  minHeight: pathname === '/sign' || pathname === '/about' ? "100vh" : "calc(100vh - 180px)", 
                  display: "flex", 
                  flexDirection: "column", 
                  maxWidth: pathname === '/sign' || pathname === '/about' ? "100%" : 1400, 
                  margin: "0 auto", 
                  padding: pathname === '/sign' || pathname === '/about' || (pathname.startsWith('/product/') && window.innerWidth < 500) ? "0" : "0 2rem"
                }}>
                  {showLoader && <Loader visible={loading} />}
                  {children}
                </div>
                <Footer />
              </ToastProvider>
            </UserProvider>
            </WishlistProvider>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
