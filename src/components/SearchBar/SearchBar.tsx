import React from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";

export default function SearchBar() {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();
  return (
    <div style={{ display: "flex", alignItems: "center", padding: "4px 12px", background: "#fff", minWidth: "300px", backgroundColor: "rgba(245, 245, 245, 1)" }}>

      <input
        type="text"
        placeholder={t("common.searchPlaceholder")}
        style={{
          border: "none",
          outline: "none",
          fontSize: "1rem",
          background: "transparent",
          flex: 1
        }}
      />
            <span style={{ fontSize: 18, color: "#888", marginRight: 8 }}>
        {/* Search icon */}
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="8" cy="8" r="7" stroke="#888" strokeWidth="2"/>
          <path d="M13.5 13.5L17 17" stroke="#888" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </span>
    </div>
  );
}
