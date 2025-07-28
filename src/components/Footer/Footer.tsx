"use client"
import React from "react";
import Input from "@/components/Inputs/Input";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ width: "100%", background: "#000", color: "#FAFAFA", padding: "40px 0 20px 0" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 32,
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 2rem",
        }}
      >
        {/* Column 1: Exclusive */}
        <div style={{ flex: "1 1 220px", minWidth: 200, maxWidth: 300, display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ fontWeight: 700, fontSize: 22 }}>Exclusive</h3>
          <span>Subscribe</span>
          <span>Get 10% off your first order</span>
          <form style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <Input border="1px solid white" borderBottom="1px solid white" width="80%" icon={<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.5 1.5L8.25 9.75" stroke="#DB4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M16.5 1.5L11.25 16.5L8.25 9.75L1.5 6.75L16.5 1.5Z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} placeholder="Enter your email" type="email" />
          </form>
        </div>
        {/* Column 2: Support */}
        <div style={{ flex: "1 1 180px", minWidth: 150, maxWidth: 220, display: "flex", flexDirection: "column", gap: 10 }}>
          <h4 style={{ fontWeight: 700, fontSize: 18 }}>Support</h4>
          <span>Email: support@example.com</span>
          <span>Phone: +1 234 567 890</span>
        </div>
        {/* Column 3: Account */}
        <div style={{ flex: "1 1 180px", minWidth: 150, maxWidth: 220, display: "flex", flexDirection: "column", gap: 10 }}>
          <h4 style={{ fontWeight: 700, fontSize: 18 }}>Account</h4>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>My Account</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Login / Register</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Cart</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Wishlist</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Shop</a>
        </div>
        {/* Column 4: Quick Link */}
        <div style={{ flex: "1 1 180px", minWidth: 150, maxWidth: 220, display: "flex", flexDirection: "column", gap: 10 }}>
          <h4 style={{ fontWeight: 700, fontSize: 18 }}>Quick Link</h4>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Privacy Policy</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Terms of Use</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>FAQ</a>
          <a href="#" style={{ color: "#FAFAFA", textDecoration: "none" }}>Contact</a>
        </div>
        {/* Column 5: Download App */}
        <div style={{ flex: "1 1 220px", minWidth: 200, maxWidth: 300, display: "flex", flexDirection: "column", gap: 12 }}>
          <h4 style={{ fontWeight: 700, fontSize: 18 }}>Download App</h4>
          <span style={{ fontSize: 14, color: "#ccc" }}>Save $3 with App New User Only</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* QR Code */}
            <Image src="icons/codes/QrCode.svg" alt="QR Code" width={80} height={80} style={{ background: "#fff" }} />
            {/* App Store Images */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Image src="icons/codes/appstore.svg" alt="App Store" width={100} height={32} style={{ objectFit: "contain", background: "#fff", borderRadius: 6 }} />
              <Image src="icons/codes/googleplay.svg" alt="Google Play" width={100} height={32} style={{ objectFit: "contain", background: "#fff", borderRadius: 6 }} />
            </div>
          </div>
          {/* Social Icons */}
          <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
            <Link href="#" aria-label="Facebook">
              <Image src="icons/social/Icon-Facebook.svg" alt="Facebook" width={22} height={22} />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Image src="icons/social/Icon-Twitter.svg" alt="Twitter" width={22} height={22} />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Image src="icons/social/Icon-Instagram.svg" alt="Instagram" width={22} height={22} />
            </Link>
            <Link href="#" aria-label="YouTube">
              <Image src="icons/social/Icon-Linkedin.svg" alt="Linkedin" width={22} height={22} />
            </Link>
          </div>
        </div>
      </div>
      {/* Copyright */}
      <div style={{ textAlign: "center", color: "#aaa", fontSize: 14, marginTop: 32 }}>
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
      {/* Responsive styles */}
      <style>{`
        @media (max-width: 1100px) {
          footer > div {
            gap: 16px !important;
          }
        }
        @media (max-width: 900px) {
          footer > div {
            flex-wrap: wrap !important;
            gap: 32px !important;
          }
          footer > div > div {
            min-width: 45vw !important;
            max-width: 100vw !important;
          }
        }
        @media (max-width: 600px) {
          footer > div {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 24px !important;
          }
          footer > div > div {
            min-width: 0 !important;
            max-width: 100vw !important;
          }
        }
      `}</style>
    </footer>
  );
}
