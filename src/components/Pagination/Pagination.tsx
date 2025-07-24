/* eslint-disable react-hooks/exhaustive-deps */
"use client"
import React, { useState, useEffect, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PaginationProps {
  pageSize: number;
  children: ReactNode[];
}

const getResponsivePageSize = (base: number) => {
  if (typeof window === "undefined") return base - 1;
  const w = window.innerWidth;
  let size = base;
  if (w >= 1200) size = base;
  else if (w >= 950) size = base-1;
  else if (w >= 750) size = base-2;
  else if (w >= 550) size = base-3;
  else size = base-4;
  return Math.max(1, size - 1);
};

const Pagination: React.FC<PaginationProps> = ({ pageSize, children }) => {
  const [page, setPage] = useState(0);
  const [responsivePageSize, setResponsivePageSize] = useState(() => getResponsivePageSize(pageSize));
  const [direction, setDirection] = useState(0); // 1 = next, -1 = prev

  useEffect(() => {
    function handleResize() {
      setResponsivePageSize(getResponsivePageSize(pageSize));
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [pageSize]);

  const totalPages = Math.ceil(children.length / responsivePageSize);
  const startIdx = page * responsivePageSize;
  const endIdx = startIdx + responsivePageSize;
  const currentItems = children.slice(startIdx, endIdx);

  const goPrev = () => {
    setDirection(-1);
    setPage((p) => Math.max(0, p - 1));
  };
  const goNext = () => {
    setDirection(1);
    setPage((p) => Math.min(totalPages - 1, p + 1));
  };

  useEffect(() => {
    if (page > totalPages - 1) setPage(0);
  }, [responsivePageSize, totalPages]);

  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
      <button
  onClick={goPrev}
  disabled={page === 0}
  className="p-2 rounded border bg-white text-black hover:bg-red-500 hover:text-white disabled:opacity-50 transition"
  aria-label="Previous"
>
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M15 19l-7-7 7-7"/>
  </svg>
</button>
        <div className="flex-1 flex flex-row justify-center flex-wrap items-center gap-10 overflow-hidden min-h-[120px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="flex flex-row justify-center flex-wrap items-center gap-10 w-full"
            >
              {currentItems}
            </motion.div>
          </AnimatePresence>
        </div>
        <button
          onClick={goNext}
          disabled={page === totalPages - 1}
className="p-2 rounded border bg-white text-black hover:bg-red-500 hover:text-white disabled:opacity-50 transition"
          aria-label="Next"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  );
};

export default Pagination;