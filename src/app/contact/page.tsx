"use client";

import React, { useState } from "react";
import Button from "@/components/Button/Button";
import Input from "@/components/Inputs/Input";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";


export default function ContactPage() {
  const { currentLanguage, changeLanguage } = useLanguage();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const validateField = (field: string, value: string) => {
    switch (field) {
      case 'name':
        return value.trim().length >= 2;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
      case 'phone':
        return /^[\+]?[1-9][\d]{0,15}$/.test(value.replace(/\s/g, ''));
      case 'message':
        return value.trim().length >= 10;
      default:
        return true;
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      phone: "",
      message: ""
    };

    if (!formData.name.trim()) {
      newErrors.name = t("contact.nameIsRequired");
    } else if (formData.name.trim().length < 2) {
      newErrors.name = t("contact.nameMustBeAtLeast2Characters");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t("contact.emailIsRequired");
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t("contact.pleaseEnterAValidEmailAddress");
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t("contact.phoneNumberIsRequired");
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = t("contact.pleaseEnterAValidPhoneNumber");
    }

    if (!formData.message.trim()) {
      newErrors.message = t("contact.messageIsRequired");
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t("contact.messageMustBeAtLeast10Characters");
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Contact form submitted:", formData);
      
      setSubmitSuccess(true);
      
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });
      
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
      
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className=" bg-white py-16 flex flex-col items-center">
      <div className="max-w-6xl mx-auto px-4 ">
        <Breadcrumb customNames={{
          "/contact": t("contact.breadcrumb")
        }} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12" style={{}}>
          <div className="lg:col-span-1 space-y-8" style={{padding: currentLanguage === 'ar' ? "20px" : "40px", backgroundColor: "rgba(255, 255, 255, 1)", boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.1)", borderRadius: "10px" }}>
            <div className="text-center lg:text-left">
              <div className={`flex mb-4 justify-center lg:justify-start items-center`}>
                <div className={`w-12 h-12 bg-red-600 rounded-full flex items-center justify-center ${currentLanguage === 'ar' ? 'ml-4' : 'mr-4'}`}>
                  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t("contact.callToUs")}</h3>
              </div>
              <p className={`text-gray-600 mb-2 ${currentLanguage === 'ar' ? 'text-right' : ''}`}>{t("contact.weAreAvailable")}</p>
              <p className={`text-gray-800 font-medium ${currentLanguage === 'ar' ? 'text-right' : ''}`}>{t("contact.phone")}: +8801611112222</p>
            </div>

            <div className="border-t border-gray-200 my-8"></div>

            <div className="text-center lg:text-left">
              <div className="flex justify-center lg:justify-start items-center mb-4">
                <div className={`w-12 h-12 bg-red-600 rounded-full flex items-center justify-center ${currentLanguage === 'ar' ? 'ml-4' : 'mr-4'}`}>
                  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <h3 className={`text-xl font-semibold text-gray-900 ${currentLanguage === 'ar' ? 'text-right' : ''}`}>{t("contact.writeToUs")}</h3>
              </div>
              <p className={`text-gray-600 mb-4 ${currentLanguage === 'ar' ? 'text-right' : ''}`}>{t("contact.fillOutOurForm")}</p>
              <div className="space-y-1">
                <p className={`text-gray-800 font-medium ${currentLanguage === 'ar' ? 'text-right' : ''}`}>{t("contact.emails")}: customer@exclusive.com</p>
                <p className={`text-gray-800 font-medium ${currentLanguage === 'ar' ? 'text-right' : ''}`}>{t("contact.emails")}: support@exclusive.com</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2" style={{padding: "40px", backgroundColor: "rgba(255, 255, 255, 1)", boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.1)", borderRadius: "10px" }}>
            <form onSubmit={handleSubmit} className="space-y-10">
                {submitSuccess && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md mb-6">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">Thank you! Your message has been sent successfully. We&apos;ll get back to you within 24 hours.</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Input
                      placeholder={t("contact.yourName")}
                      value={formData.name}
                      onChange={handleInputChange("name")}
                      width="100%"
                      isValid={validateField("name", formData.name)}
                      style={{ 
                        backgroundColor: "rgba(245, 245, 245, 1)",
                        border: errors.name ? "1px solid #dc2626" : "1px solid transparent"
                      }}
                    />
                    {errors.name && (
                      <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder={t("contact.yourEmail")}
                      value={formData.email}
                      onChange={handleInputChange("email")}
                      width="100%"
                      isValid={validateField("email", formData.email)}
                      style={{ 
                        backgroundColor: "rgba(245, 245, 245, 1)",
                        border: errors.email ? "1px solid #dc2626" : "1px solid transparent"
                      }}
                    />
                    {errors.email && (
                      <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      type="tel"
                      placeholder={t("contact.yourPhone")}
                      value={formData.phone}
                      onChange={handleInputChange("phone")}
                      width="100%"
                      isValid={validateField("phone", formData.phone)}
                      style={{ 
                        backgroundColor: "rgba(245, 245, 245, 1)",
                        border: errors.phone ? "1px solid #dc2626" : "1px solid transparent"
                      }}
                    />
                    {errors.phone && (
                      <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <textarea
                    placeholder={t("contact.yourMessage")}
                    value={formData.message}
                    onChange={handleInputChange("message")}
                    rows={6}
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                    style={{ 
                      backgroundColor: "rgba(245, 245, 245, 1)",
                      border: errors.message ? "1px solid #dc2626" : "1px solid transparent"
                    }}
                  />
                  {errors.message && (
                    <p className="text-red-600 text-sm mt-1">{errors.message}</p>
                  )}
                </div>
                    
                <div className="flex justify-end">
                  <Button
                    paddingX="32"
                    background={isSubmitting ? "#9ca3af" : "#DB4444"}
                    radius="4px"
                    style={{ 
                      padding: "12px 32px", 
                      fontWeight: "600",
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      opacity: isSubmitting ? 0.7 : 1
                    }}
                    onClick={isSubmitting ? undefined : () => {}}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t("contact.sending")}
                      </div>
                    ) : (
                      t("contact.sendMessage")
                    )}
                  </Button>
                </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
