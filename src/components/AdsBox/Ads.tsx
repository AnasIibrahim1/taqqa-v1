"use client"
import React, { useState, useEffect, useRef } from "react";

const adsImages = [
  "/images/ads.png",
  "/images/ads.png",
  "/images/ads.png",
  "/images/ads.png",
];

export default function Ads() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % adsImages.length);
    }, 5000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current]);

  // Jump to image on dot click
  const goTo = (idx: number) => setCurrent(idx);

  return (
    <>
      <div
        className="ads-box-responsive"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 900,
          height: 350,
          margin: "0 auto",
          borderRadius: 16,
          overflow: "hidden",
          background: "#eee",
          boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Images */}
        {adsImages.map((src, idx) => (
          <img
            key={src + idx}
            src={src}
            alt={`Ad ${idx + 1}`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: idx === current ? 1 : 0,
              transition: "opacity 0.6s cubic-bezier(.4,0,.2,1)",
              zIndex: idx === current ? 2 : 1,
            }}
          />
        ))}
        {/* Dots */}
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 0,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: 10,
            zIndex: 10,
          }}
        >
          {adsImages.map((_, idx) => (
            <span
              key={idx}
              onClick={() => goTo(idx)}
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: idx === current ? "#DB4444" : "#fff",
                border: "2px solid #DB4444",
                cursor: "pointer",
                transition: "background 0.3s, border 0.3s",
                display: "inline-block",
              }}
            />
          ))}
        </div>
      </div>
      <style>{`
        .ads-box-responsive {
          width: 100%;
          max-width: 900px;
          height: 350px;
        }
        @media (max-width: 700px) {
          .ads-box-responsive {
            height: 45vw;
            min-height: 180px;
            border-radius: 10px;
          }
        }
        @media (max-width: 500px) {
          .ads-box-responsive {
            height: 38vw;
            min-height: 120px;
            border-radius: 6px;
          }
        }
      `}</style>
    </>
  );
}
