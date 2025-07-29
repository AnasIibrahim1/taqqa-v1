"use client"
import React, { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar/SearchBar";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import Image from "next/image";

const headerHeight = "120px";
const topBarHeight = "40px";
const lowerBarHeight = "80px";

export default function Header() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // This should be connected to your auth system

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.user-dropdown')) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
            <button style={{marginLeft: "10px", padding: "5px 10px", border: "1px solid #fff", color: "#fff", fontSize: "0.95rem", cursor: "pointer" }} onClick={() => isLoggedIn ? setIsLoggedIn(false) : setIsLoggedIn(true)}>
              {isLoggedIn ? "Logout" : "Login"}
            </button>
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
        <div style={{ fontWeight: "bold", fontSize: "1.7rem", flex: "0 0 auto" }}>
          <img src="/images/taqa.png" alt="logo" style={{width: "100px", height: "100px"}} />
        </div>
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
            {!isLoggedIn && <Link href="/sign">Sign Up</Link>}
          </nav>
          {/* Right: SearchBar and Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px", marginLeft: "auto" }}>
            <div style={{ marginLeft: 24 }}>
              <SearchBar />
            </div>
            {/* Love Icon with badge */}
            <Link href="/wishlist">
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
                    fontWeight: 700,
                    minWidth: 18,
                    textAlign: "center",
                    zIndex: 5,
                  }}
                >
                  {wishlistCount}
                </span>
              </div>
            </Link>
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


            {/* User Profile Dropdown */}
            {isLoggedIn && (
              <div className="user-dropdown" style={{ position: "relative", marginLeft: 16 }}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "4px",
                    borderRadius: "50%",
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "#f3f4f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid #e5e7eb"
                  }}>
                    <svg width="16" height="16" fill="none" stroke="#6b7280" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <svg 
                    width="12" 
                    height="12" 
                    fill="none" 
                    stroke="#6b7280" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24"
                    style={{
                      transform: userDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s"
                    }}
                  >
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div style={{
                    position: "absolute",
                    top: "100%",
                    right: 0,
                    marginTop: "8px",
                    background: "rgba(0, 0, 0, 0.6)",
                    borderRadius: "16px",
                    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
                    backdropFilter: "blur(9.5px)",
                    WebkitBackdropFilter: "blur(9.5px)",
                    minWidth: "200px",
                    zIndex: 1000,
                    overflow: "hidden"
                  }}>
                    
                    <div style={{ }}>
                      <Link href="/account" style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "8px 16px",
                        color: "white",
                        textDecoration: "none",
                        fontSize: "14px",
                        transition: "background-color 0.2s"
                      }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                        Manage My Account
                      </Link>
                      
                      <Link href="/orders" style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "8px 16px",
                        color: "white",
                        textDecoration: "none",
                        fontSize: "14px",
                        transition: "background-color 0.2s"
                      }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
                          <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 1.946 2.944 3.42 3.42 0 0 1-1.946 2.944 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-1.946-2.944 3.42 3.42 0 0 1 1.946-2.944z"/>
                        </svg>
                        My Orders
                      </Link>
                      
                      <Link href="/cancellations" style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "8px 16px",
                        color: "white",
                        textDecoration: "none",
                        fontSize: "14px",
                        transition: "background-color 0.2s"
                      }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
                          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                          <line x1="12" y1="9" x2="12" y2="13"/>
                          <line x1="12" y1="17" x2="12.01" y2="17"/>
                        </svg>
                        My Cancellations
                      </Link>
                      
                      <Link href="/reviews" style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "8px 16px",
                        color: "white",
                        textDecoration: "none",
                        fontSize: "14px",
                        transition: "background-color 0.2s"
                      }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
                          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z"/>
                        </svg>
                        My Reviews
                      </Link>
                    </div>
                    
                    <div style={{ }}>
                      <button
                        onClick={() => {
                          setIsLoggedIn(false);
                          setUserDropdownOpen(false);
                          // Add logout logic here
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "8px 16px",
                          color: "white",
                          background: "none",
                          border: "none",
                          width: "100%",
                          textAlign: "left",
                          fontSize: "14px",
                          cursor: "pointer",
                          transition: "background-color 0.2s"
                        }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                          <polyline points="16,17 21,12 16,7"/>
                          <line x1="21" y1="12" x2="9" y2="12"/>
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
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
                {!isLoggedIn && <Link href="/sign">Sign Up</Link>}

              </nav>
              <div style={{ margin: "12px 0", transition: "all 0.5s" }}>
                <SearchBar />
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 24, transition: "all 0.5s" }}>
                <Link href="/wishlist">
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
                        fontWeight: 700,
                        minWidth: 18,
                        textAlign: "center",
                      }}
                    >
                      {wishlistCount}
                    </span>
                  </div>
                </Link>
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
                {/* Mobile User Profile */}
                {isLoggedIn && (
                <div className="user-dropdown" style={{ position: "relative" }}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      padding: "2px",
                      borderRadius: "50%",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: "#f3f4f6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #e5e7eb"
                    }}>
                      <svg width="14" height="14" fill="none" stroke="#6b7280" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                    <svg 
                      width="10" 
                      height="10" 
                      fill="none" 
                      stroke="#6b7280" 
                      strokeWidth="2" 
                      viewBox="0 0 24 24"
                      style={{
                        transform: userDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s"
                      }}
                    >
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </button>

                  {/* Mobile Dropdown Menu */}
                  {userDropdownOpen && (
                    <div style={{
                      position: "absolute",
                      top: "100%",
                      right: 0,
                      marginTop: "8px",
background: "rgba(0, 0, 0, 0.6)",
borderRadius: "16px",
boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
backdropFilter: "blur(9.5px)",
WebkitBackdropFilter: "blur(9.5px)",
                      minWidth: "180px",
                      zIndex: 1000,
                      overflow: "hidden"
                    }}>
                     
                      
                      <div style={{ }}>
                        <Link href="/account" style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "8px 12px",
                          color: "white",
                          textDecoration: "none",
                          fontSize: "13px",
                          transition: "background-color 0.2s"
                        }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                          Manage My Account
                        </Link>
                        
                        <Link href="/orders" style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "8px 12px",
                          color: "white",
                          textDecoration: "none",
                          fontSize: "13px",
                          transition: "background-color 0.2s"
                        }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "10px" }}>
                            <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 1.946 2.944 3.42 3.42 0 0 1-1.946 2.944 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-1.946-2.944 3.42 3.42 0 0 1 1.946-2.944z"/>
                          </svg>
                          My Orders
                        </Link>
                        
                        <Link href="/cancellations" style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "8px 12px",
                          color: "white",
                          textDecoration: "none",
                          fontSize: "13px",
                          transition: "background-color 0.2s"
                        }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "10px" }}>
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                            <line x1="12" y1="9" x2="12" y2="13"/>
                            <line x1="12" y1="17" x2="12.01" y2="17"/>
                          </svg>
                          My Cancellations
                        </Link>
                        
                        <Link href="/reviews" style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "8px 12px",
                          color: "white",
                          textDecoration: "none",
                          fontSize: "13px",
                          transition: "background-color 0.2s"
                        }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "10px" }}>
                            <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z"/>
                          </svg>
                          My Reviews
                        </Link>
                      </div>
                      
                      <div style={{  }}>
                        <button
                          onClick={() => {
                            setIsLoggedIn(false);
                            setUserDropdownOpen(false);
                            // Add logout logic here
                          }}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "8px 12px",
                            color: "white",
                            background: "none",
                            border: "none",
                            width: "100%",
                            textAlign: "left",
                            fontSize: "13px",
                            cursor: "pointer",
                            transition: "background-color 0.2s"
                          }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "black"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ marginRight: "10px" }}>
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                            <polyline points="16,17 21,12 16,7"/>
                            <line x1="21" y1="12" x2="9" y2="12"/>
                          </svg>
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                )}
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
