"use client"
import React, { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";

const categories = [
  {
    name: "woman's fashion",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 2l3 7h-6l3-7zm0 0v4m-5 7h10l1 9H6l1-9zm0 0l-2 9m12-9l2 9"/></svg>
    ),
    subcategories: ["Dresses", "Shoes", "Bags"],
  },
  {
    name: "men's fashion",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>
    ),
    subcategories: ["Shirts", "Shoes", "Watches"],
  },
  {
    name: "electronics",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 20h10"/></svg>
    ),
  },
  {
    name: "home & life style",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 12l9-9 9 9"/><path d="M9 21V9h6v12"/></svg>
    ),
  },
  {
    name: "medicine",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 7h2m-1 0v6"/></svg>
    ),
  },
  {
    name: "sports",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/></svg>
    ),
  },
  {
    name: "babys & toys",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M2 17c2-2 6-2 10-2s8 0 10 2"/></svg>
    ),
  },
  {
    name: "groceries & pets",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 3v4M8 3v4"/></svg>
    ),
  },
  {
    name: "healthy & beauty",
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
    ),
  },
];

export default function Sidebar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();

  const sidebarContent = (
    <nav className="pt-6">
      <ul className="space-y-2">
        {categories.map((cat) => (
          <li key={cat.name}>
            {cat.subcategories ? (
              <div>
                <button
                  className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-gray-100 transition"
                  onClick={() => setOpenDropdown((prev) => (prev === cat.name ? null : cat.name))}
                >
                  <span>{t(`sidebar.${cat.name}`)}</span>
                  <svg
                    className={`w-4 h-4 ${currentLanguage === 'ar' ? 'mr-2' : 'ml-2'} transition-transform ${openDropdown === cat.name ? "rotate-90" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={currentLanguage === 'ar' ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
                  </svg>
                </button>
                {openDropdown === cat.name && (
                  <ul className="ml-5 mt-1 space-y-1">
                    {cat.subcategories.map((sub) => (
                      <li key={sub}>
                        <button className={`w-full ${currentLanguage === 'ar' ? 'text-right' : 'text-left'} px-2 py-1 rounded hover:bg-gray-50 text-sm`}>
                          {t(`sidebar.${sub.toLowerCase()}`)}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <button className={`w-full px-3 py-2 rounded hover:bg-gray-100 transition ${currentLanguage === 'ar' ? 'text-right' : 'text-left'}`}>
                {t(`sidebar.${cat.name}`)}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );

  // Icons only for small screens
  const iconsGrid = (
    <div className="w-full flex flex-row justify-center flex-wrap items-center">
      <div className="flex flex-row justify-center flex-wrap gap-2 p-2">
        {categories.map((cat) => (
          <button
            key={cat.name}
            className={` flex items-center justify-center p-4 rounded-lg border transition cursor-pointer select-none
              ${selected === cat.name ? 'bg-red-100 border-red-400 text-red-600' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
            onClick={() => setSelected(cat.name)}
            aria-label={cat.name}
          >
            {cat.icon}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Sidebar for large screens */}
      <aside
        className={`hidden lg:block ${currentLanguage === 'ar' ? 'border-l border-gray-200' : 'border-r border-gray-200'}`}
        style={{ minWidth: "25%" }}
      >
        {sidebarContent}
      </aside>
      {/* Icons grid for small screens only */}
      <aside className="block lg:hidden w-full" style={{ minWidth: "25%" }}>
        {iconsGrid}
      </aside>
    </>
  );
}
