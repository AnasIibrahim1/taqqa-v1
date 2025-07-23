import React, { useState } from "react";

interface InputProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
  type?: string;
  border?: string;
  width?: string;
}

export default function Input({ placeholder, value, onChange, icon, width, border, type = "text" }: InputProps) {
  const [internalValue, setInternalValue] = useState(value || "");
  const showIcon = (value !== undefined ? value : internalValue).length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    onChange && onChange(e);
  };

  return (
    <div style={{ position: "relative", width: width }}>
      <input
        type={type}
        placeholder={placeholder}
        value={value !== undefined ? value : internalValue}
        onChange={handleChange}
        style={{
          padding: "8px 12px",
          borderRadius: 4,
          border: border,
          minWidth: 0,
          width: "100%",
          boxSizing: "border-box",
          paddingRight: showIcon ? 32 : 12,
        }}
      />
      {showIcon && (
        <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#DB4444", fontSize: 18 }}>
          {icon || <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 10.5L9 14.5L15 7.5" stroke="#DB4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </span>
      )}
    </div>
  );
}
