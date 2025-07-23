import React from "react";

export default function Stars({ count = 5 }: { count?: number }) {
  return (
    <span style={{ color: "#FFD700", fontSize: 16 }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </span>
  );
} 