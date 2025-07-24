"use client"
import React from "react";

interface Product {
  id: number;
  image: string;
  title: string;
  price: number;
  oldPrice?: number | null;
  discount: number;
  reviews: number;
}

interface ProductCardProps {
  product: Product;
  hovered: number | null;
  setHovered: (id: number | null) => void;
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

export default function ProductCard({ product, hovered, setHovered, onAddToCart }: ProductCardProps) {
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
      onMouseEnter={() => setHovered(product.id)}
      onMouseLeave={() => setHovered(null)}
    >
                {/* Eye & Heart icons */}
                <span
          style={{
            position: "absolute",
            top: 12,
            right: 44,
            background: "rgba(255,255,255,0.9)",
            borderRadius: "50%",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            zIndex: 2,
          }}
        >
          <svg width="18" height="18" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>
        </span>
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
          }}
        >
          <svg width="18" height="18" fill="none" stroke="#DB4444" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 21C12 21 4 13.5 4 8.5C4 5.5 6.5 3 9.5 3C11.04 3 12.5 4 13 5.09C13.5 4 14.96 3 16.5 3C19.5 3 22 5.5 22 8.5C22 13.5 12 21 12 21Z"/></svg>
        </span>
      {/* Image & Overlay */}
      <div style={{position: "relative",  width: "100%", height: 220, overflow: "hidden", margin: "0 auto", backgroundColor: "#F5F5F5" }}>
        
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "70%", height: "100%", objectFit: "contain", margin: "0 auto" }}
        />
        {/* Discount badge */}
        {product.discount > 0 && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "#DB4444",
              color: "#fff",
              borderRadius: 8,
              padding: "4px 10px",
              fontWeight: 600,
              fontSize: 14,
              zIndex: 2,
            }}
          >
            -{product.discount}%
          </span>
        )}

        {/* Add to Cart Button (animated) */}
        <div 
          style={{
            position: "absolute",
            left: 0,
            bottom: hovered === product.id ? 0 : -50,
            width: "100%",
            background: "#000",
            color: "#fff",
            textAlign: "center",
            fontWeight: 600,
            fontSize: 16,
            padding: "12px 0",
            borderRadius: "0",
            cursor: "pointer",
            opacity: hovered === product.id ? 1 : 0,
            transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
            zIndex: 3,
          }}
          onClick={onAddToCart}
        >
          Add to Cart
        </div>
      </div>
      {/* Title & Price */}
      <div style={{ padding: "18px 16px 10px 16px" }}>
        <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 6 }}>{product.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ color: "#DB4444", fontWeight: 700, fontSize: 18 }}>${product.price}</span>
          {product.oldPrice && (
            <span style={{ color: "#888", textDecoration: "line-through", fontSize: 15 }}>${product.oldPrice}</span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Stars />
          <span style={{ color: "#888", fontSize: 14, fontWeight: 600 }}>({product.reviews})</span>
        </div>
      </div>
    </div>
  );
} 