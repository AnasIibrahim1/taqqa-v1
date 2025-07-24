"use client";
import React from "react";

const Loader = ({ visible = true }: { visible?: boolean }) => (
  <div
    className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white bg-opacity-90 transition-opacity duration-500 ${
      visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
    }`}
    style={{ transitionProperty: "opacity" }}
  >
    <div className="relative">
      <div className="h-16 w-16 rounded-full border-4 border-t-red-500 border-b-red-300 border-l-transparent border-r-transparent animate-spin shadow-lg" style={{ borderRightColor: "#f87171", borderLeftColor: "#fca5a5" }}></div>
      <div className="absolute inset-0 flex items-center justify-center">
      </div>
    </div>
  </div>
);
export default Loader;