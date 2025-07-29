/* eslint-disable react/jsx-no-undef */
"use client"
import React from "react";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/Toast/ToastContainer";
import Pagination from "@/components/Pagination/Pagination";
import WishlistCard from "@/components/Products/WishlistCard";
import { useCart } from "@/context/CartContext";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Titles from "@/components/Titles/Titles";
import Products from "@/components/Products/Products";

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, duration: 0.5 } },
  exit: { opacity: 0, y: -40, scale: 0.95, transition: { duration: 0.3 } },
};

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (wishlist.length === 0) {
    return (
      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        justifyContent: "center", 
        minHeight: "60vh",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>💔</div>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem", color: "#333" }}>
          Your Wishlist is Empty
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#666", marginBottom: "2rem", maxWidth: "400px" }}>
          Start adding products to your wishlist by clicking the heart icon on any product.
        </p>
        <Link 
          href="/" 
          style={{
            background: "#DB4444",
            color: "white",
            padding: "12px 24px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "1rem",
            transition: "background-color 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#b91c1c"}
          onMouseLeave={(e) => e.currentTarget.style.background = "#DB4444"}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const wishlistItems = wishlist.map((item) => (
    <motion.div key={item.id} variants={cardVariants}>
      <WishlistCard
        item={item}
        onAddToCart={() =>
          addToCart({
            id: item.id,
            title: item.title,
            image: item.image,
            price: item.price,
            quantity: 1,
          })
        }
      />
    </motion.div>
  ));

  return (
    <>
    <div style={{ padding: "2rem 0" }}>
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: "20px", marginBottom: "0.5rem", color: "#333" }}>
          My Wishlist ({wishlist.length})
        </h1>
        <Link href="/shop">
          <button style={{
            padding: '8px 16px',
            backgroundColor: "transparent",
            color: "black",
            border: "1px solid #000",
            borderRadius: "0px",
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            width: '150px',
            height: '40px',
          }}
          >
            Move all to Bag
          </button>
        </Link>
      </div>
      <Pagination pageSize={5}>
        {wishlistItems}
      </Pagination>
    </div>
    <div className="justforu">
        <Titles title="Just For You" buttonText="See All" buttonLink="/shop" buttonColor="transparent" buttonTextColor="black" buttonBorder="1px solid #000" buttonRadius="0px" />
        <div>
        <Products/>
        </div>
    </div>
    </>
  );
} 