import React from "react";

export default function SearchBar() {
  return (
    <div style={{ display: "flex", alignItems: "center", border: "1px solid #ccc", borderRadius: "20px", padding: "4px 12px", background: "#fff", minWidth: "300px" }}>

      <input
        type="text"
        placeholder="What are you looking for?"
        style={{
          border: "none",
          outline: "none",
          fontSize: "1rem",
          background: "transparent",
          flex: 1
        }}
      />
            <span style={{ fontSize: 18, color: "#888", marginRight: 8 }}>
        {/* Simple magnifier glass icon (SVG) */}
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="9" cy="9" r="7" stroke="#888" strokeWidth="2" />
          <line x1="14.4142" y1="14" x2="1 8" y2="17.5858" stroke="#888" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}
