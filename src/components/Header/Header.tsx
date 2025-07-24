"use client"
import React, { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar/SearchBar";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const headerHeight = "120px";
const topBarHeight = "40px";
const lowerBarHeight = "80px";

export default function Header() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  return (
    <header style={{ width: "100%", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", position: "relative", zIndex: 10 }}>
      {/* Top Bar */}
      <div
        style={{
          minHeight: topBarHeight,
          background: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 2rem",
          fontSize: "0.95rem",
          position: "relative",
          
        }}
      >
        {/* Centered Sale Statement */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <span style={{ color: "#fff", pointerEvents: "auto", textAlign: "center", fontSize: "0.95rem" }}>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
            <Link
              href="/"
              style={{ color: "#fff", fontWeight: "normal", textDecoration: "underline", marginLeft: "10px" }}
            >
              Shop Now
            </Link>
          </span>
        </div>
        {/* Language Dropdown Justified End */}
        <div
          style={{
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginLeft: "auto",
            zIndex: 1,
          }}
        >
          <select style={{ marginLeft: 4 }}>
            <option value="en" style={{color: "#000"}}>English</option>
            <option value="ar" style={{color: "#000"}}>Arabic</option>
          </select>
        </div>
      </div>
      {/* Lower Header */}
      <div
        style={{
          minHeight: lowerBarHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 2rem",
          background: "#fff",
          flexWrap: "wrap",
          maxWidth: 1400,
          margin: "0 auto",
        }}
      >
        {/* Logo */}
        <div style={{ fontWeight: "bold", fontSize: "1.7rem", flex: "0 0 auto" }}>LOGO</div>
        {/* Hamburger for mobile */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            fontSize: 28,
            cursor: "pointer",
            marginLeft: 16,
          }}
          className="header-hamburger"
          aria-label="Toggle menu"
        >
          <span>☰</span>
        </button>
        {/* Navigation, Search, Icons - Desktop */}
        <div
          className="header-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            flex: 1,
            position: "relative",
          }}
        >
          <nav
            className="header-desktop-nav"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-100%)",
              display: "flex",
              gap: "2rem",
              transition: "all 0.2s",
            }}
          >
            <Link href="/">Home</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/about">About</Link>
            <Link href="/signup">Sign Up</Link>
          </nav>
          {/* Right: SearchBar and Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px", marginLeft: "auto" }}>
            <div style={{ marginLeft: 24 }}>
              <SearchBar />
            </div>
            {/* Love Icon with badge */}
            <div style={{ position: "relative", marginLeft: 24 }}>
              <svg width="30" height="30" fill="none" stroke="#222" strokeWidth="1" viewBox="0 0 24 24" style={{cursor: "pointer"}}><path d="M12 21C12 21 4 13.5 4 8.5C4 5.5 6.5 3 9.5 3C11.04 3 12.5 4 13 5.09C13.5 4 14.96 3 16.5 3C19.5 3 22 5.5 22 8.5C22 13.5 12 21 12 21Z"/></svg>
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  right: -8,
                  background: "#DB4444",
                  color: "#fff",
                  borderRadius: "50%",
                  padding: "2px 7px",
                  fontSize: 12,
                }}
              >
                2
              </span>
            </div>
            {/* Cart Icon with badge */}
            <Link href="/cart">
            <div style={{ position: "relative", marginLeft: 16 }}>
              <svg width="30" height="30" fill="none" stroke="#222" strokeWidth="1" viewBox="0 0 24 24">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  right: -8,
                  background: "#DB4444",
                  color: "#fff",
                  borderRadius: "50%",
                  padding: "2px 7px",
                  fontSize: 12,
                  fontWeight: 700,
                  minWidth: 18,
                  textAlign: "center",
                  zIndex: 5,
                }}
              >
                {cartCount}
              </span>
            </div>
            </Link>
          </div>
        </div>
        {/* Mobile Menu */}
        <div
          className="header-mobile"
          style={{
            display: menuOpen ? "flex" : "none", // أو استخدم always display: flex مع maxHeight/opacity
            flexDirection: "column",
            justifyContent: "center",
            width: "100%",
            background: "#fff",
            marginTop: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            borderRadius: "0 0 12px 12px",
            transition: "all 0.5s",
            maxHeight: menuOpen ? "500px" : "0",
            opacity: menuOpen ? 1 : 1,
            padding: menuOpen ? "24px 0" : "0 0",
          }}
        >
          {menuOpen && (
            <>
              <nav style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center", transition: "all 0.5s", }}>
                <Link href="/">Home</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/about">About</Link>
                <Link href="/signup">Sign Up</Link>
              </nav>
              <div style={{ margin: "12px 0", transition: "all 0.5s" }}>
                <SearchBar />
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 24, transition: "all 0.5s" }}>
                <div style={{ position: "relative" }}>
                <svg width="30" height="30" fill="none" stroke="#222" strokeWidth="1" viewBox="0 0 24 24" style={{cursor: "pointer"}}><path d="M12 21C12 21 4 13.5 4 8.5C4 5.5 6.5 3 9.5 3C11.04 3 12.5 4 13 5.09C13.5 4 14.96 3 16.5 3C19.5 3 22 5.5 22 8.5C22 13.5 12 21 12 21Z"/></svg>
                  <span
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -8,
                      background: "#DB4444",
                      color: "#fff",
                      borderRadius: "50%",
                      padding: "2px 7px",
                      fontSize: 12,
                    }}
                  >
                    2
                  </span>
                </div>
                <div style={{ position: "relative" }}>
                <svg width="30" height="30" fill="none" stroke="#222" strokeWidth="1" viewBox="0 0 24 24">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
                  <span
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -8,
                      background: "#DB4444",
                      color: "#fff",
                      borderRadius: "50%",
                      padding: "2px 7px",
                      fontSize: 12,
                    }}
                  >
                    3
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {/* Responsive styles */}
      <style>{`
        @media (max-width: 1350px) {
          .header-desktop-nav {
            position: static !important;
            left: unset !important;
            transform: unset !important;
            justify-content: end !important;
            width: 100%;
          }
        }
        @media (max-width: 900px) {
          .header-desktop {
            display: none !important;
          }
          .header-hamburger {
            display: block !important;
          }
          .header-mobile {
            display: flex !important;
          }
        }
        @media (max-width: 600px) {
          header {
            min-width: 0;
          }
          .header-mobile nav a {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </header>
  );
}
