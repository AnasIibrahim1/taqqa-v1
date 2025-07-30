/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button/Button";
import { useCart } from "@/context/CartContext";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";

export default function CheckoutPage() {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const { cart, removeFromCart } = useCart();
  const router = useRouter();
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    town: "",
    email: "",
    phone: "",
  });
  
  // Payment and coupon state
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [saveInfo, setSaveInfo] = useState(true);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping
  const total = subtotal + shipping;
  const discountedTotal = appliedCoupon === "save10" ? total * 0.9 : total;

  const handleApplyCoupon = () => {
    if (couponCode.trim().toLowerCase() === "save10") {
      setAppliedCoupon("save10");
    } else {
      setAppliedCoupon(null);
      alert("Invalid coupon code");
    }
  };

  const handlePlaceOrder = () => {
    // Validate required fields
    const requiredFields = ["firstName", "streetAddress", "town", "email", "phone"];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      alert(t("checkout.pleaseFillInAllRequiredFields"));
      return;
    }
    
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }
    
    alert("Order placed successfully!");
    // Here you would typically send the order to your backend
  };

  if (cart.length === 0) {
    return (
      <div style={{ width: "100%", margin: "40px auto", textAlign: "center" }}>
        <Breadcrumb customNames={{
          "/": t("breadcrumb.cart"),
            "/checkout": t("breadcrumb.checkout")
        }} />
        <div style={{ marginTop: "100px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Your cart is empty</h2>
          <p style={{ color: "#666", marginBottom: "2rem" }}>Add some products to your cart to proceed with checkout</p>
          <Button paddingX="8" background="#DB4444" style={{ fontSize: 17 }} onClick={() => router.push("/")}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", margin: "40px auto" }}>
      <Breadcrumb customNames={{
        "/": t("breadcrumb.cart"),
          "/checkout": t("breadcrumb.checkout")
      }} />
      <div style={{ display: "flex", gap: 32, marginTop: 32 }}>
        {/* Left Section - Billing Details */}
        <div style={{ flex: 2 }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "semibold", marginBottom: "2rem" }}>{t("checkout.billingDetails")}</h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", color: "gray", marginBottom: 8, fontWeight: 600 }}>
                  {t("checkout.firstName")} <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    backgroundColor: "rgba(245, 245, 245, 1)",
                    borderRadius: 4,
                    fontSize: 16
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block",  color: "gray", marginBottom: 8, fontWeight: 600 }}>
                {t("checkout.companyName")}
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "rgba(245, 245, 245, 1)",
                  borderRadius: 4,
                  fontSize: 16
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", color: "gray", marginBottom: 8, fontWeight: 600 }}>
                {t("checkout.streetAddress")} <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                value={formData.streetAddress}
                onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "rgba(245, 245, 245, 1)",
                  borderRadius: 4,
                  fontSize: 16
                }}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", color: "gray", marginBottom: 8, fontWeight: 600 }}>
                {t("checkout.apartment")}
              </label>
              <input
                type="text"
                value={formData.apartment}
                onChange={(e) => handleInputChange("apartment", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "rgba(245, 245, 245, 1)",
                  borderRadius: 4,
                  fontSize: 16
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", color: "gray", marginBottom: 8, fontWeight: 600 }}>
                {t("checkout.town")} <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                value={formData.town}
                onChange={(e) => handleInputChange("town", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "rgba(245, 245, 245, 1)",
                  borderRadius: 4,
                  fontSize: 16
                }}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", color: "gray", marginBottom: 8, fontWeight: 600 }}>
                {t("checkout.phone")} <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "rgba(245, 245, 245, 1)",
                  borderRadius: 4,
                  fontSize: 16
                }}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", color: "gray",  marginBottom: 8, fontWeight: 600 }}>
                {t("checkout.email")} <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "rgba(245, 245, 245, 1)",
                  borderRadius: 4,
                  fontSize: 16
                }}
                required
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                style={{ 
                  width: 18, 
                  height: 18,
                  accentColor: "#DB4444" // Using the same red color as seen elsewhere in the codebase
                }}
              />
              <span style={{ fontSize: 16 }}>
                {t("checkout.saveInfo")}
              </span>
            </div>
          </div>
        </div>

        {/* Right Section - Order Summary */}
        <div style={{ flex: 1 }}>
          <div style={{ borderRadius: 12,  padding: 24, }}>
            
            {/* Product List */}
            <div style={{ marginBottom: 20 }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    style={{ width: 40, height: 40, borderRadius: 4, objectFit: "cover" }} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{item.title}</div>
                    <div style={{ color: "#666", fontSize: 12 }}>Qty: {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>${item.price}</div>
                </div>
              ))}
            </div>

            <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #eee" }} />

            {/* Order Summary */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span>{t("checkout.subtotal")}:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span>{t("checkout.shipping")}:</span>
                <span>Free</span>
              </div>
              <hr style={{ margin: "12px 0", border: "none", borderTop: "1px solid #eee" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16 }}>
                <span>{t("checkout.total")}:</span>
                <span>${discountedTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div style={{ marginBottom: 20 }}>
              <h4 style={{ fontWeight: 600, marginBottom: 12 }}>{t("checkout.paymentMethod")}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === "bank"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ 
                      width: 16, 
                      height: 16,
                      accentColor: "#DB4444" 
                    }}
                  />
                  <span>{t("checkout.bank")}</span>
                  <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
                    <img src="/icons/social/bkash.png" alt="bKash" style={{ height: 20, objectFit: "contain" }} />
                    <img src="/icons/social/visa.png" alt="Visa" style={{ height: 20, objectFit: "contain" }} />
                    <img src="/icons/social/master.png" alt="Mastercard" style={{ height: 20, objectFit: "contain" }} />
                    <img src="/icons/social/nagad.png" alt="Nagad" style={{ height: 20, objectFit: "contain" }} />
                  </div>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ 
                      width: 16, 
                      height: 16,
                      accentColor: "#DB4444" 
                    }}
                  />
                  <span>{t("checkout.cashOnDelivery")}</span>
                </label>
              </div>
            </div>

            {/* Coupon Section */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  placeholder={t("checkout.couponCode")}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: 4,
                    fontSize: 14
                  }}
                />
                <Button 
                  paddingX="8" 
                  background="#DB4444" 
                  style={{ 
                    fontSize: 14, 
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    padding: "8px 16px",
                    cursor: "pointer"
                  }} 
                  onClick={handleApplyCoupon}
                >
                  {t("checkout.applyCoupon")}
                </Button>
              </div>
              {appliedCoupon && (
                <div style={{ color: "#0a0", fontWeight: 600, fontSize: 14, marginTop: 8 }}>
                  {t("checkout.couponApplied")}
                </div>
              )}
            </div>

            {/* Place Order Button */}
            <Button 
              paddingX="8" 
              background="#DB4444" 
              style={{ 
                width: "100%", 
                fontSize: 16, 
                fontWeight: 600,
                color: "white",
                border: "none",
                borderRadius: 4,
                padding: "12px",
                cursor: "pointer"
              }} 
              onClick={handlePlaceOrder}
            >
              {t("checkout.placeOrder")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
} 