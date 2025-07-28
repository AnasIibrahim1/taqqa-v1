"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface BreadcrumbProps {
  customNames?: { [key: string]: string };
}

export default function Breadcrumb({ customNames = {} }: BreadcrumbProps) {
  const pathname = usePathname();

  const getBreadcrumbItems = () => {
    const paths = pathname.split('/').filter(Boolean);
    const items = [{ name: 'Home', path: '/' }];

    let currentPath = '';
    paths.forEach((path, index) => {
      currentPath += `/${path}`;
      
      const customName = customNames[currentPath];
      const name = customName || path.charAt(0).toUpperCase() + path.slice(1);
      
      items.push({ name, path: currentPath });
    });

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  return (
    <div style={{
      height: "100px",
      display: "flex",
      alignItems: "center",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
        color: "#6b7280"
      }}>
        {breadcrumbItems.map((item, index) => (
          <React.Fragment key={item.path}>
            {index > 0 && (
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            )}
            {index === breadcrumbItems.length - 1 ? (
              <span style={{ color: "#111827", fontWeight: "600" }}>
                {item.name}
              </span>
            ) : (
              <Link 
                href={item.path}
                style={{
                  color: "#6b7280",
                  textDecoration: "none",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#374151"}
                onMouseLeave={(e) => e.currentTarget.style.color = "#6b7280"}
              >
                {item.name}
              </Link>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
} 