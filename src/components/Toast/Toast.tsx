"use client"
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ToastProps {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number;
  onClose: (id: string) => void;
}

const toastVariants = {
  initial: { opacity: 0, y: 50, scale: 0.3 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.5, transition: { duration: 0.2 } }
};

const getToastStyles = (type: string) => {
  const baseStyles = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    minWidth: "300px",
    maxWidth: "400px",
    fontSize: "14px",
    fontWeight: "500",
    position: "relative" as const,
    overflow: "hidden"
  };

  switch (type) {
    case "success":
      return {
        ...baseStyles,
        background: "linear-gradient(135deg, #10B981, #059669)",
        color: "white",
        borderLeft: "4px solid #047857"
      };
    case "error":
      return {
        ...baseStyles,
        background: "linear-gradient(135deg, #EF4444, #DC2626)",
        color: "white",
        borderLeft: "4px solid #B91C1C"
      };
    case "warning":
      return {
        ...baseStyles,
        background: "linear-gradient(135deg, #F59E0B, #D97706)",
        color: "white",
        borderLeft: "4px solid #B45309"
      };
    case "info":
      return {
        ...baseStyles,
        background: "linear-gradient(135deg, #3B82F6, #2563EB)",
        color: "white",
        borderLeft: "4px solid #1D4ED8"
      };
    default:
      return baseStyles;
  }
};

const getIcon = (type: string) => {
  switch (type) {
    case "success":
      return (
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      );
    case "error":
      return (
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      );
    case "warning":
      return (
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/>
        </svg>
      );
    case "info":
      return (
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4"/>
          <path d="M12 8h.01"/>
        </svg>
      );
    default:
      return null;
  }
};

export default function Toast({ id, message, type, duration = 3000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  return (
    <motion.div
      variants={toastVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={getToastStyles(type)}
    >
      {getIcon(type)}
      <span style={{ flex: 1 }}>{message}</span>
      <button
        onClick={() => onClose(id)}
        style={{
          background: "none",
          border: "none",
          color: "currentColor",
          cursor: "pointer",
          padding: "4px",
          borderRadius: "4px",
          opacity: 0.7,
          transition: "opacity 0.2s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
        onMouseLeave={(e) => e.currentTarget.style.opacity = "0.7"}
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </motion.div>
  );
} 