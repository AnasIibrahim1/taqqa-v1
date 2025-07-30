"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/Button/Button";
import Input from "@/components/Inputs/Input";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/components/Toast/ToastContainer";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";
import Loader from "@/components/Loader/Loader";

export default function SignPage() {
  const { login, register, isLoggedIn, isLoading } = useUser();
  const { showToast } = useToast();
  const router = useRouter();
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showHomeLoader, setShowHomeLoader] = useState(false);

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
        // Validate login fields
        if (!formData.email || !formData.password) {
          showToast(t("sign.fillRequired"), "error");
          setIsSubmitting(false);
          return;
        }
        
        // Login
        const result = await login(formData.email, formData.password);
        if (result.success) {
          showToast(t("sign.loginSuccess"), "success");
          setShowHomeLoader(true);
          setTimeout(() => {
            router.push("/");
          }, 3000);
        } else {
          showToast(t("sign.loginFailed"), "error");
        }
      } else {
        // Register - Validate all required fields
        if (!formData.firstName || !formData.email || !formData.password || !formData.phone) {
          showToast(t("sign.fillRequired"), "error");
          setIsSubmitting(false);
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
          setShowHomeLoader(true);
          setTimeout(() => {
            router.push("/");
          }, 3000);
        } else {
          showToast(result.message, "error");
        }
      }
    } catch (error) {
        showToast(t("sign.anError"), "error");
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
              {isLogin ? t("sign.loginTitle") : t("sign.registerTitle")}
            </h1>
            <p className="text-gray-600" style={{ fontSize: "16px" }}  >
              {isLogin ? t("sign.desc") : t("sign.desc")}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <>
                <div>
                  <Input
                    placeholder={t("sign.firstName")}
                    value={formData.firstName}
                    onChange={handleInputChange("firstName")}
                    width="100%"
                    borderBottom="1px solid #e5e7eb"
                  />
                </div>
                <div>
                  <Input
                    placeholder={t("sign.lastName")}
                    value={formData.lastName}
                    onChange={handleInputChange("lastName")}
                    width="100%"
                    borderBottom="1px solid #e5e7eb"
                  />
                </div>
                <div>
                  <Input
                   placeholder={t("sign.phone")}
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
                placeholder={isLogin ? t("sign.email") : t("sign.email")}
                value={formData.email}
                onChange={handleInputChange("email")}
                width="100%"
                borderBottom="1px solid #e5e7eb"
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder={t("sign.password")}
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
                    {isSubmitting ? t("sign.loggingIn") : t("sign.login")}
                  </Button>
                  <button
                    type="button"
                    className="text-sm text-[#DB4444] hover:text-[#DB4443] cursor-pointer" 
                    style={{ width: "40%", textAlign: "right" }}
                    onClick={() => {}}
                  >
                    {t("sign.forgotPassword")}
                  </button>
                </div>
              ) : (
                <Button
                  paddingX="0"
                  background={isSubmitting || isLoading ? "#ccc" : "#DB4444"}
                  radius="4px"
                  style={{ width: "100%", padding: "12px" }}
                >
                  {isSubmitting ? t("sign.creatingAccount") : t("sign.createAccount")}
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
                    {t("sign.signUpWithGoogle")}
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
