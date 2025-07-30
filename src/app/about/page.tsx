/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect } from "react";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Pagination from "@/components/Pagination/Pagination";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize(); // Set initial width
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const stats = [
    {
      icon: (
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9,22 9,12 15,12 15,22"/>
        </svg>
      ),
      number: "10.5k",
      text: t("about.sellersActive")
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
      number: "33k",
      text: t("about.monthlySale"),
      highlight: true
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      number: "45.5k",
      text: t("about.customerActive")
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
      number: "25k",
      text: t("about.annualGross")
    }
  ];

  const team = [
    {
      name: "Tom Cruise",
      position: "Founder & Chairman",
      image: "/images/man.png",
      website: "#",
      linkedin: "#"
    },
    {
      name: "Emma Watson",
      position: "Managing Director",
      image: "/images/wo.png",
      website: "#",
      linkedin: "#"
    },
    {
      name: "Will Smith",
      position: "Product Designer",
      image: "/images/man2.png",
      website: "#",
      linkedin: "#"
    },
    {
        name: "Will Smith",
        position: "Product Designer",
        image: "/images/man2.png",
        website: "#",
        linkedin: "#"
    },
    {
        name: "Will Smith",
        position: "Product Designer",
        image: "/images/man2.png",
        website: "#",
        linkedin: "#"
      }
  ];

  const features = [
    {
      icon: (
        <svg width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/>
          <circle cx="6.5" cy="16.5" r="2.5"/>
          <circle cx="16.5" cy="16.5" r="2.5"/>
        </svg>
      ),
      title: t("about.freeAndFastDelivery"),
      description: t("about.freeDeliveryDesc")
    },
    {
      icon: (
        <svg width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
        </svg>
      ),
      title: t("about.customerService"),
      description: t("about.customerServiceDesc")
    },
    {
      icon: (
        <svg width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      ),
      title: t("about.moneyBack"),
      description: t("about.moneyBackDesc")
    }
  ];

  return (
    <div className="bg-white py-16 w-full">
      <div className="mx-auto" style={{
        paddingLeft: windowWidth < 750 ? "10px" : (currentLanguage === 'ar' ? "0" : "9rem"), 
        paddingRight: windowWidth < 750 ? "10px" : (currentLanguage === 'ar' ? "9rem" : "0")
      }}>
        <Breadcrumb customNames={{
          "/about": t("breadcrumb.about")
        }} />

        {/* Our Story Section */}
        <div className="flex flex-row w-full justify-between" style={{
          flexDirection: windowWidth < 600 ? "column" : "row",
          marginBottom: "56px"
        }}>
          <div className="space-y-6 flex flex-col justify-center" style={{width: windowWidth < 600 ? "100%" : "40%", margin: windowWidth < 600 ? "20px 0" : "0"}}>
            <h1 className=" font-bold text-gray-900 mb-6" style={{fontSize: "54px"}}>{t("about.ourStory")}</h1>
            <div className="space-y-4 text-black leading-relaxed">
              <p>
                {t("about.launchedIn2015")}
              </p>
              <p>
                {t("about.exclusiveHasMoreThan1MillionProducts")}
              </p>
            </div>
          </div>
          <div className="w-full" style={{width: windowWidth < 600 ? "100%" : "50%"}}>
              <img
                src="/images/about.jpg"
                alt="Our Story"
                className="w-full h-full object-cover shadow-lg"
                style={{objectFit: "cover", borderRadius: windowWidth < 600 ? "10px 10px 10px 10px" : "10px 0px 0px 10px"}}
              />
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-6 mb-20" style={{
          paddingRight: windowWidth < 750 ? "0" : (currentLanguage === 'ar' ? "0" : "9rem"), 
          paddingLeft: windowWidth < 750 ? "0" : (currentLanguage === 'ar' ? "9rem" : "0")
        }}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg text-center shadow-md bg-white hover:bg-[#DB4444] group transition-all duration-500`}
            >
              <div className={`flex justify-center mb-4 text-white p-3 rounded-lg bg-[#C1C1C1] w-fit mx-auto group-hover:bg-[#E67C7C] transition-all duration-500`} style={{borderRadius: "50%"}}>
                <div className="p-4 bg-[#000000] group-hover:bg-white transition-all duration-500" style={{borderRadius: "50%"}}>
                  <div className="group-hover:[&>svg]:stroke-black transition-all duration-500">
                    {stat.icon}
                  </div>
                </div>
              </div>
              <div className={`text-2xl font-bold mb-2 text-black group-hover:text-white transition-all duration-500`}>
                {stat.number}
              </div>
              <div className={`text-sm text-black group-hover:text-white transition-all duration-500`}>
                {stat.text}
              </div>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="mb-20 flex flex-row justify-between w-full" style={{ paddingLeft: windowWidth < 750 ? "0" : (currentLanguage === 'ar' ? "9rem" : "0")}}>
          <Pagination showArrows={false} pageSize={4}>
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-200 flex justify-center items-center" style={{ 
                  width: windowWidth < 500 ? "100%" : "370px", 
                  height: windowWidth < 500 ? "auto" : "430px",
                }}>
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className=" object-cover"
                    style={{
                      maxWidth: windowWidth < 500 ? "95%" : "100%",
                      maxHeight: windowWidth < 500 ? "95%" : "100%"
                    }}
                  />
                </div>
                <h3 className=" font-semibold text-gray-900 mb-2 mt-5" style={{fontSize: "32px", textAlign: "left"}}>{member.name}</h3>
                <p className="text-gray-600 mb-4" style={{textAlign: "left"}}>{member.position}</p>
                <div className="flex justify-start space-x-4">
                  <a href={member.website} className="text-gray-400 hover:text-gray-600">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                    </svg>
                  </a>
                  <a href={member.linkedin} className="text-gray-400 hover:text-gray-600">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </Pagination>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 m-auto" style={{
          paddingRight: windowWidth < 750 ? "0" : (currentLanguage === 'ar' ? "0" : "9rem"),
          paddingLeft: windowWidth < 750 ? "0" : (currentLanguage === 'ar' ? "9rem" : "0")
        }}>
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className={`flex justify-between mb-4 text-white p-3 rounded-lg bg-[#C1C1C1] w-fit mx-auto group-hover:bg-[#E67C7C] transition-all duration-500`} style={{borderRadius: "50%"}}>
                <div className="p-4 bg-[#000000] group-hover:bg-white transition-all duration-500" style={{borderRadius: "50%"}}>
                  <div className="group-hover:[&>svg]:stroke-black transition-all duration-500">
                    {feature.icon}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
