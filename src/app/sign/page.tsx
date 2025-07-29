"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/Button/Button";
import Input from "@/components/Inputs/Input";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/components/Toast/ToastContainer";
import { useRouter } from "next/navigation";

export default function SignPage() {
  const { login, register, isLoggedIn, isLoading } = useUser();
  const { showToast } = useToast();
  const router = useRouter();
  
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  useEffect(() => {
    const savedForm = localStorage.getItem("signForm");
    if (savedForm) {
      const { isLogin: savedIsLogin, formData: savedFormData } = JSON.parse(savedForm);
      setIsLogin(savedIsLogin);
      setFormData(savedFormData);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("signForm", JSON.stringify({ isLogin, formData }));
  }, [isLogin, formData]);

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isLogin) {
        // Login
        const result = await login(formData.email, formData.password);
        if (result.success) {
          showToast(result.message, "success");
          router.push("/");
        } else {
          showToast(result.message, "error");
        }
      } else {
        // Register
        if (!formData.firstName || !formData.email || !formData.password) {
          showToast("Please fill in all required fields", "error");
          return;
        }
        
        const result = await register({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
        });
        
        if (result.success) {
          showToast(result.message, "success");
          router.push("/");
        } else {
          showToast(result.message, "error");
        }
      }
    } catch (error) {
      showToast("An error occurred. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleAuth = () => {
    console.log("Google authentication");
  };

  return (
    <div className="min-h-screen mt-10 mb-10 flex w-full m-0 p-0">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <Image
          src="/images/Side.jpg"
          alt="Side image"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* Right Side - Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-semibold text-gray-900 mb-2" style={{ fontSize: "36px" }}>
              {isLogin ? "Login to Exclusive" : "Create Account"}
            </h1>
            <p className="text-gray-600" style={{ fontSize: "16px" }}  >
              {isLogin ? "Enter your details below" : "Enter your details below"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <>
                <div>
                  <Input
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={handleInputChange("firstName")}
                    width="100%"
                    borderBottom="1px solid #e5e7eb"
                  />
                </div>
                <div>
                  <Input
                    placeholder="Enter your last name"
                    value={formData.lastName}
                    onChange={handleInputChange("lastName")}
                    width="100%"
                    borderBottom="1px solid #e5e7eb"
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange("phone")}
                    width="100%"
                    borderBottom="1px solid #e5e7eb"
                  />
                </div>
              </>
            )}

            <div>
              <Input
                type="email"
                placeholder={isLogin ? "Enter your email" : "Enter your email"}
                value={formData.email}
                onChange={handleInputChange("email")}
                width="100%"
                borderBottom="1px solid #e5e7eb"
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange("password")}
                width="100%"
                borderBottom="1px solid #e5e7eb"
              />
            </div>

            {/* Buttons */}
            <div className="space-y-4">
              {isLogin ? (
                <div className="flex items-center justify-between cursor-pointer">
                  <Button
                    paddingX="0"
                    background={isSubmitting || isLoading ? "#ccc" : "#DB4444"}
                    radius="4px" 
                    style={{ width: "40%", padding: "12px" }}
                  >
                    {isSubmitting ? "Logging in..." : "Login"}
                  </Button>
                  <button
                    type="button"
                    className="text-sm text-[#DB4444] hover:text-[#DB4443] cursor-pointer" 
                    style={{ width: "40%", textAlign: "right" }}
                    onClick={() => {}}
                  >
                    Forgot password?
                  </button>
                </div>
              ) : (
                <Button
                  paddingX="0"
                  background={isSubmitting || isLoading ? "#ccc" : "#DB4444"}
                  radius="4px"
                  style={{ width: "100%", padding: "12px" }}
                >
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </Button>
              )}


            {!isLogin && (
              <Button
                paddingX="0"
                background="white"
                radius="4px"
                style={{ 
                  width: "100%", 
                  padding: "12px",
                  border: "1px solid #e5e7eb",
                  color: "#374151"
                }}
                onClick={handleGoogleAuth}
              >
                <div className="flex items-center justify-center gap-2">
                  <Image
                    src="/icons/common/Icon-Google.svg"
                    alt="Google"
                    width={20}
                    height={20}
                  />
                  Sign up with Google
                </div>
              </Button>
            )}
            </div>

            {/* Additional Links */}
            <div className="text-center space-y-4">
              {isLogin ? (
                <>
                  <div className="text-sm text-gray-600">
                    Don&apos;t have account?{" "}
                    <button
                      type="button"
                      className="text-gray-600 font-medium cursor-pointer" style={{ borderBottom: "1px solid rgb(80, 80, 80)" }}
                      onClick={() => setIsLogin(false)}
                    >
                      Sign up
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-sm text-gray-600">
                  Already have account?{" "}
                  <button
                    type="button"
                    className="text-gray-600 font-medium cursor-pointer" style={{ borderBottom: "1px solid rgb(80, 80, 80)" }}
                    onClick={() => setIsLogin(true)}
                  >
                    Login
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
