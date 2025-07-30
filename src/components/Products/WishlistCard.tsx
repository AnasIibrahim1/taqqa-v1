/* eslint-disable @next/next/no-img-element */
"use client"
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/Toast/ToastContainer";
import { useTranslation } from "@/hooks/useTranslation";

interface WishlistItem {
  id: number;
  title: string;
  image: string;
  price: number;
}

interface WishlistCardProps {
  item: WishlistItem;
  onAddToCart: () => void;
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span style={{ color: "#FFD700", fontSize: 16 }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </span>
  );
}

export default function WishlistCard({ item, onAddToCart }: WishlistCardProps) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const { removeFromWishlist } = useWishlist();
  const { showToast } = useToast();
  const { t } = useTranslation();
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        overflow: "hidden",
        position: "relative",
        transition: "box-shadow 0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Remove from wishlist button */}
      <span
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          background: "rgba(255,255,255,0.9)",
          borderRadius: "50%",
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          zIndex: 2,
          cursor: "pointer",
        }}
        onClick={(e) => {
          e.stopPropagation();
          removeFromWishlist(item.id);
          showToast(`${item.title} ${t("wishlist.removedFromWishlist")}`, "info");
        }}
        title={t("wishlist.removeFromWishlist")}
      >
        <svg width="18" height="18" fill="none" stroke="#000000" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-6 5v6m4-6v6"/>
        </svg>
      </span>


      {/* Image */}
      <div style={{position: "relative", width: "100%", height: 220, overflow: "hidden", margin: "0 auto", backgroundColor: "#F5F5F5" }}>
        <img
          src={item.image}
          alt={item.title}
          style={{ width: "70%", height: "100%", objectFit: "contain", margin: "0 auto" }}
        />
        
        {/* Add to Cart Button (animated) */}
        <div 
          style={{
            position: "absolute",
            left: 0,
            bottom: hovered ? 0 : -50,
            width: "100%",
            background: "#000",
            color: "#fff",
            textAlign: "center",
            fontWeight: 600,
            fontSize: 16,
            padding: "12px 0",
            borderRadius: "0",
            cursor: "pointer",
            opacity: hovered ? 1 : 0,
            transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
            zIndex: 3,
          }}
          onClick={() => {
            onAddToCart();
            showToast(`${t("cart.addedToCart")} ${item.title}`, "success");
          }}
        >
          {t("cart.addToCart")}
        </div>
      </div>

      {/* Title & Price */}
      <div style={{ padding: "18px 16px 10px 16px" }}>
        <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 6 }}>{item.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ color: "#DB4444", fontWeight: 700, fontSize: 18 }}>${item.price}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Stars />
          <span style={{ color: "#888", fontSize: 14, fontWeight: 600 }}>(0)</span>
        </div>
      </div>
    </div>
  );
} 