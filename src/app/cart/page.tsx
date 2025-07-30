"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button/Button";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/Toast/ToastContainer";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";

export default function CartPage() {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { showToast } = useToast();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 750);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const handleQuantity = (id: number, qty: number) => {
    updateQuantity(id, Math.max(1, qty));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 20 : 0;
  const total = subtotal + shipping;

  const handleApplyCoupon = () => {
    if (cart.length === 0) {
      showToast(t("cart.cartEmpty"), "error");
      return;
    }
    
    if (coupon.trim().toLowerCase() === "save10") {
      setAppliedCoupon("save10");
      showToast(t("cart.couponApplied"), "success");
    } else {
      setAppliedCoupon(null);
      showToast(t("cart.invalidCouponCode"), "error");
    }
  };

  const discountedTotal = appliedCoupon === "save10" ? total * 0.9 : total;

  return (
    <div style={{ width: "100%", margin: "40px auto" }}>
      <Breadcrumb customNames={{
        "/cart": t("breadcrumb.cart")
      }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          background: '#f5f5f5', 
          borderRadius: 8, 
          padding: '12px 16px', 
          fontWeight: 700, 
          fontSize: isMobile ? 14 : 16, 
          marginBottom: 8,
          flexWrap: isMobile ? 'wrap' : 'nowrap'
        }}>
          <div style={{ flex: isMobile ? 1 : 2 }}>{t("cart.product")}</div>
          <div style={{ flex: 1, display: isMobile ? 'none' : 'block' }}>{t("cart.price")}</div>
          <div style={{ flex: 1, textAlign: 'center' }}>{t("cart.quantity")}</div>
          <div style={{ flex: 1, textAlign: 'center' }}>{t("cart.subtotal")}</div>
        </div>
        {cart.map((item) => (
          <div key={item.id} style={{ 
            display: 'flex', 
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'stretch' : 'center', 
            justifyContent: 'space-between', 
            background: '#fff', 
            borderRadius: 12, 
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)', 
            padding: isMobile ? 12 : 16, 
            gap: isMobile ? 12 : 16, 
            position: 'relative' 
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              flex: isMobile ? 1 : 2, 
              position: 'relative',
              flexDirection: isMobile ? 'row' : 'row'
            }}>
              <img src={item.image} alt={item.title} style={{ 
                width: isMobile ? 50 : 60, 
                height: isMobile ? 50 : 60, 
                borderRadius: 8, 
                objectFit: 'cover' 
              }} />
              <span
                onClick={() => {
                  removeFromCart(item.id);
                  showToast(`${item.title} ${t("cart.removedFromCart")}`, "info");
                }}
                style={{
                  position: 'absolute',
                  top: -15,
                  left: currentLanguage === 'ar' ? "auto" : 2,
                  right: currentLanguage === 'ar' ? 2 : "auto",
                  width: 22,
                  height: 22,
                  background: '#DB4444',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: 'pointer',
                  zIndex: 2,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.10)'
                }}
                title="Remove"
              >
                ×
              </span>
              <div>
                <div style={{ 
                  fontWeight: 600, 
                  fontSize: window.innerWidth < 750 ? 14 : 17, 
                  marginLeft: currentLanguage === 'ar' ? "0px" : "10px", 
                  marginRight : currentLanguage === 'ar' ? "10px" : "0px" 
                }}>{item.title}</div>
                {window.innerWidth < 750 && (
                  <div style={{ color: '#DB4444', fontWeight: 700, fontSize: 14, marginTop: 4 }}>
                    ${item.price}
                  </div>
                )}
              </div>
            </div>
            <div style={{ 
              flex: 1, 
              display: window.innerWidth < 750 ? 'none' : 'flex', 
              alignItems: 'center',  
              justifyContent: 'center' 
            }}>
              <div style={{ color: '#DB4444', fontWeight: 700, fontSize: 16, flex: 1 }}>${item.price}</div>
            </div>
            
            <div style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center',  
              justifyContent: 'center',
              flexDirection: window.innerWidth < 750 ? 'row' : 'row',
              gap: window.innerWidth < 750 ? 8 : 0
            }}>
              {window.innerWidth < 750 && <span style={{ fontSize: 12, color: '#666' }}>Qty:</span>}
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) => handleQuantity(item.id, Number(e.target.value))}
                style={{ 
                  width: window.innerWidth < 750 ? 40 : 50, 
                  textAlign: 'center', 
                  border: '1px solid #ccc', 
                  borderRadius: 4, 
                  padding: 4 
                }}
              />
            </div>
            <div style={{ 
              flex: 1, 
              textAlign: 'center', 
              fontWeight: 600, 
              fontSize: window.innerWidth < 750 ? 14 : 16 
            }}>
              ${item.price * item.quantity}
            </div>
          </div>
        ))}
      </div>
      <div style={{ 
        display: "flex",
        flexDirection: window.innerWidth < 750 ? 'column' : 'row',
        justifyContent: 'space-between', 
        gap: window.innerWidth < 750 ? 12 : 16, 
        marginBottom: 32 
      }}>
        <Button 
          paddingX="6" 
          background="transparent" 
          style={{ 
            fontWeight: 600, 
            width: window.innerWidth < 750 ? "100%" : "15%", 
            color:"black", 
            border: "1px solid rgba(0, 0, 0, 0.5)", 
            borderRadius: 4, 
            padding: 10 
          }}  
          onClick={() => router.push("/")}
        >
          {t("cart.returnToShop")}
        </Button>
        <Button 
          paddingX="6" 
          background="transparent" 
          style={{ 
            fontWeight: 600, 
            width: window.innerWidth < 750 ? "100%" : "15%", 
            color:"black", 
            border: "1px solid rgba(0, 0, 0, 0.5)", 
            borderRadius: 4, 
            padding: 4 
          }} 
          onClick={() => router.back()}
        >
          {t("cart.updateCart")}
        </Button>
      </div>
      <div style={{ 
        display: "flex", 
        flexDirection: window.innerWidth < 750 ? 'column' : 'row',
        gap: window.innerWidth < 750 ? 12 : 12, 
        alignItems: window.innerWidth < 750 ? 'stretch' : "center", 
        marginBottom: 32 
      }}>
        <input
          type="text"
          placeholder={t("cart.couponCode")}
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          style={{ 
            border: "1px solid #ccc", 
            borderRadius: 4, 
            padding: 10, 
            minWidth: window.innerWidth < 750 ? "100%" : "20%" 
          }}
        />
        <Button 
          paddingX="10" 
          background="#DB4444" 
          style={{ 
            fontWeight: 400, 
            width: window.innerWidth < 750 ? "100%" : "15%", 
            color: "white", 
            borderRadius: 4, 
            padding: 10 
          }} 
          onClick={handleApplyCoupon}
        >
          {t("cart.applyCoupon")}
        </Button>
        {appliedCoupon && (
          <span style={{ 
            color: "#0a0", 
            fontWeight: 600, 
            marginLeft: window.innerWidth < 750 ? 0 : 8,
            textAlign: window.innerWidth < 750 ? 'center' : 'left'
          }}>
            {t("cart.couponApplied")}
          </span>
        )}
      </div>    
      <div style={{ maxWidth: 350, marginLeft: "auto", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: 24, border: "1px solid rgba(0, 0, 0, 0.5)" }}>
        <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 18 }}>{t("cart.cartTotal")}</h3>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, borderBottom : "1px solid rgba(0, 0, 0, 0.5)", padding:4 }}>
          <span>{t("cart.subtotal")}</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, borderBottom : "1px solid rgba(0, 0, 0, 0.5)", padding:4 }}>
          <span>{t("cart.shipping")}</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 500, fontSize: 18, marginBottom: 18, padding:4 }}>
          <span>{t("cart.total")}</span>
          <span>${discountedTotal.toFixed(2)}</span>
        </div>
        <Button 
          paddingX="8" 
          background={cart.length > 0 ? "#DB4444" : "#ccc"} 
          style={{ 
            width: "100%", 
            fontSize: 17,
            cursor: cart.length > 0 ? "pointer" : "not-allowed"
          }} 
          onClick={() => {
            if (cart.length > 0) {
              router.push("/checkout");
            } else {
              showToast(t("cart.cartEmpty"), "error");
            }
          }}
        >
          {t("cart.proceedToCheckout")}
        </Button>
      </div>
    </div>
  );
} 