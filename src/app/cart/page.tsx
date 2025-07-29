"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button/Button";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/Toast/ToastContainer";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { showToast } = useToast();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const router = useRouter();

  const handleQuantity = (id: number, qty: number) => {
    updateQuantity(id, Math.max(1, qty));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 20 : 0;
  const total = subtotal + shipping;

  const handleApplyCoupon = () => {
    if (coupon.trim().toLowerCase() === "save10") {
      setAppliedCoupon("save10");
    } else {
      setAppliedCoupon(null);
      alert("Invalid coupon code");
    }
  };

  const discountedTotal = appliedCoupon === "save10" ? total * 0.9 : total;

  return (
    <div style={{ width: "100%", margin: "40px auto" }}>
      <Breadcrumb customNames={{
        "/cart": "Shopping Cart"
      }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f5f5f5', borderRadius: 8, padding: '12px 16px', fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
          <div style={{ flex: 2 }}>Product</div>
          <div style={{ flex: 1, }}>Price</div>
          <div style={{ flex: 1, textAlign: 'center' }}>Quantity</div>
          <div style={{ flex: 1, textAlign: 'center' }}>Subtotal</div>
        </div>
        {cart.map((item) => (
          <div key={item.id} style={{ display: 'flex', flex:1, alignItems: 'center', justifyContent: 'space-between', background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: 16, gap: 16, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', flex: 2, position: 'relative' }}>
              <img src={item.image} alt={item.title} style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover' }} />
              <span
                onClick={() => {
                  removeFromCart(item.id);
                  showToast(`${item.title} removed from cart!`, "info");
                }}
                style={{
                  position: 'absolute',
                  top: 2,
                  left: 2,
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
                <div style={{ fontWeight: 600, fontSize: 17 }}>{item.title}</div>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center',  justifyContent: 'center' }}>
            <div style={{ color: '#DB4444', fontWeight: 700, fontSize: 16 , flex : 1, }}>${item.price}</div>

            </div>
            
<div style={{ flex: 1, display: 'flex', alignItems: 'center',  justifyContent: 'center' }}>
<input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) => handleQuantity(item.id, Number(e.target.value))}
                style={{ width: 50, textAlign: 'center', border: '1px solid #ccc', borderRadius: 4, padding: 4 }}
              />
</div>
            <div style={{ flex: 1, textAlign: 'center', fontWeight: 600, fontSize: 16 }}>
              ${item.price * item.quantity}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex",justifyContent: 'space-between', gap: 16, marginBottom: 32 }}>

        <Button paddingX="6" background="transparent" style={{ fontWeight: 600, width: "15%", color:"black", border: "1px solid rgba(0, 0, 0, 0.5)", borderRadius: 4, padding: 10 }}  onClick={() => router.push("/")}>
          Return to Shop
        </Button>
        <Button paddingX="6" background="transparent" style={{ fontWeight: 600, width: "15%", color:"black", border: "1px solid rgba(0, 0, 0, 0.5)", borderRadius: 4, padding: 4 }} onClick={() => router.back()}>
          Update Cart
        </Button>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 32 }}>
        <input
          type="text"
          placeholder="Coupon code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          style={{ border: "1px solid #ccc", borderRadius: 4, padding: 10, minWidth: "20%" }}
        />
        <Button paddingX="10" background="#DB4444" style={{ fontWeight:400, width: "15%", color:"white", borderRadius: 4, padding: 10 }} onClick={handleApplyCoupon}>
          Apply Coupon
        </Button>
        {appliedCoupon && <span style={{ color: "#0a0", fontWeight: 600, marginLeft: 8 }}>Coupon Applied!</span>}
      </div>    
      <div style={{ maxWidth: 350, marginLeft: "auto", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: 24, border: "1px solid rgba(0, 0, 0, 0.5)" }}>
        <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 18 }}>Cart Total</h3>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, borderBottom : "1px solid rgba(0, 0, 0, 0.5)", padding:4 }}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, borderBottom : "1px solid rgba(0, 0, 0, 0.5)", padding:4 }}>
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 500, fontSize: 18, marginBottom: 18, padding:4 }}>
          <span>Total</span>
          <span>${discountedTotal.toFixed(2)}</span>
        </div>
        <Button paddingX="8" background="#DB4444" style={{ width: "100%", fontSize: 17 }} onClick={() => router.push("/checkout")}>
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
} 