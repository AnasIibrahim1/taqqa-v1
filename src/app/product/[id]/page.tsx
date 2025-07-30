/* eslint-disable @next/next/no-img-element */
"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/Toast/ToastContainer";
import Products, { Product } from "@/components/Products/Products";
import Stars from "@/components/Products/Stars";
import { products } from "@/data/products";
import Titles from "@/components/Titles/Titles";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";

const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetailsPage() {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const { id } = useParams();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const product = products.find((p) => p.id === Number(id)) || products[0];
  const [mainImage, setMainImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 500);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const images = product.subImages && product.subImages.length > 0 ? product.subImages : [product.image];

  return (
    <>
          <Breadcrumb customNames={{
        [`/product/${id}`]: product.title
      }} />
    <div style={{ display: "flex", flexWrap: "wrap", gap: 32, margin: "80px auto", width: "100%", justifyContent: "space-around" }}>
      <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 24, flex: 1, width: "50%" }}>
        <div style={{ display: "flex", flexDirection: isMobile ? "row" : "column", flexWrap: "wrap", gap: 12,  }}>
          {images.map((img, idx) => (
            <img
              key={img + idx}
              src={img}
              alt={product.title}
              style={{ width: "90px", height: "90px", objectFit: "contain", borderRadius: 8, border: mainImage === img ? "1px solidrgb(0, 0, 0)" : "1px solid #eee", cursor: "pointer", background: "#eee" }}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minWidth: 300, minHeight: 300, background: "#fff", borderRadius: 12 }}>
          <img 
            src={mainImage} 
            alt={product.title} 
            style={{ 
              width: isMobile ? "100%" : "100%", 
              height: isMobile ? "auto" : "100%", 
              background: "#eee", 
              objectFit: "contain" 
            }} 
          />
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 320, display: "flex", flexDirection: "column", gap: 18, width: isMobile ? "100%" : "50%" }}>
        <h2 style={{ fontSize: isMobile ? 20 : 28, fontWeight: 700 }}>{product.title}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <Stars />
          <span style={{ color: "#888", fontSize: 15 }}>({t("product.reviews")})</span>
          <span>|</span>
          <span style={{ color: "#00FF66", fontWeight: 600, fontSize: 15,}}>{t("product.inStock")}</span>
        </div>
        <div style={{ fontSize: isMobile ? 20 : 28, color: "#222" }}>${product.price.toFixed(2)}</div>
        <div style={{ color: "#444", fontSize: isMobile ? 12 : 15, maxWidth: 400 }}>
          PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal. Pressure sensitive.
        </div>
        <hr style={{ width: "60%", border: "1px solid #eee" }}/>
        {product.colors && product.colors.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontWeight: 500 }}>{t("product.colors")}:</span>
            {product.colors.map((color, idx) => (
              <span
                key={color + idx}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: color,
                  border: selectedColor === idx ? "1px solid rgb(0, 0, 0)" : "2px solid #eee",
                  display: "inline-block",
                  cursor: "pointer",
                  marginRight: 6,
                }}
                onClick={() => setSelectedColor(idx)}
              />
            ))}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", width: "100%" }}>
          <span style={{ fontWeight: 500 }}>{t("product.size")}:</span>
          {sizes.map((size) => (
            <button
              key={size}
              style={{
                padding: "4px 14px",
                borderRadius: 6,
                border: selectedSize === size ? "1px solid #DB4444" : "1px solid #ccc",
                background: selectedSize === size ? "#DB4444" : "#fff",
                color: selectedSize === size ? "#fff" : "#222",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 15,
              }}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
          <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} style={{ padding: "4px 10px", fontSize: 18, borderRadius: 6, border: "1px solid #ccc", background: "#fff", cursor: "pointer" }}>-</button>
          <span style={{ fontSize: 18, fontWeight: 600 }}>{quantity}</span>
          <button onClick={() => setQuantity((q) => q + 1)} style={{ padding: "4px 10px", fontSize: 18, borderRadius: 6, border: "1px solid #ccc", background: "#fff", cursor: "pointer" }}>+</button>
          <button
            style={{ padding: "10px 50px", borderRadius: 6, background: "#DB4444", color: "#fff", fontSize: 17, border: "none", marginLeft: 10, cursor: "pointer" }}
            onClick={() => {
              addToCart({
                id: product.id,
                title: product.title,
                image: mainImage,
                price: product.price,
                quantity,
              });
              showToast(t("product.addedToCart"), "success");
            }}
          >
            {t("product.buyNow")}
          </button>
          <button 
            style={{ marginLeft: 10, background: "#fff", border: "1px solid #ccc", borderRadius: 6, padding: 10, cursor: "pointer" }}
            onClick={() => {
              if (isInWishlist(product.id)) {
                removeFromWishlist(product.id);
                showToast(t("product.removedFromWishlist"), "info");
              } else {
                addToWishlist({
                  id: product.id,
                  title: product.title,
                  image: mainImage,
                  price: product.price,
                });
                showToast(t("product.addedToWishlist"), "success");
              }
            }}
          >
            <svg 
              width="22" 
              height="22" 
              fill={isInWishlist(product.id) ? "#DB4444" : "none"} 
              stroke="#DB4444" 
              strokeWidth="2" 
              viewBox="0 0 24 24"
            >
              <path d="M12 21C12 21 4 13.5 4 8.5C4 5.5 6.5 3 9.5 3C11.04 3 12.5 4 13 5.09C13.5 4 14.96 3 16.5 3C19.5 3 22 5.5 22 8.5C22 13.5 12 21 12 21Z"/>
            </svg>
          </button>
        </div>    
        <div style={{ borderRadius: 10, marginTop: 18, display: "flex", flexDirection: "column", border: "1px solid #000", width: "fit-content" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "20px", borderBottom: "1px solid #000" }}>
            <svg width="22" height="22" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>
<div style={{ display: "flex", flexDirection: "column", alignItems: "left" }}>
<span>{t("product.freeDelivery")}</span>
<span style={{ color: "#000", textDecoration: "underline", fontSize: 13, }}>{t("product.enterPostalCodeForDeliveryAvailability")}</span>
</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "20px"}}>
            <svg width="22" height="22" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
            <div style={{display: "flex", flexDirection: "column", alignItems: "left"}}>
            <span>{t("product.returnDelivery")}</span>
            <span style={{ color: "#000", fontSize: 13,}}>{t("product.free30DaysDeliveryReturns")} <a href="#" style={{ color: "black", textDecoration: "underline" }}>{t("product.details")}</a></span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px", marginTop:"100px"}}>
<Titles title={t("product.relatedItems")} />
    <div style={{width:"100%", display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"20px"}}>
      <Products showViewAllButton={true} viewAllLink="/products" />
    </div>
    </div>
    </>
  );
} 