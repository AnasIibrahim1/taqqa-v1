"use client"
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button/Button";
import { AnimatePresence, motion } from "framer-motion";
import { products as defaultProducts } from "@/data/products";
import { useTranslation } from "@/hooks/useTranslation";

export interface Product {
  id: number;
  image: string;
  title: string;
  price: number;
  oldPrice?: number | null;
  discount: number;
  reviews: number;
  colors?: string[];
}

interface ProductsProps {
  products?: Product[];
  showViewAllButton?: boolean;
}

const gridVariants = {
  visible: { transition: { staggerChildren: 0.08 } },
  hidden: {},
  exit: {},
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, duration: 0.5 } },
  exit: { opacity: 0, y: -40, scale: 0.95, transition: { duration: 0.3 } },
};

export default function Products({ products, showViewAllButton = false }: ProductsProps) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const { addToCart } = useCart();

  const usedProducts = products && products.length > 0 ? products : defaultProducts;
  const visibleProducts = showAll || usedProducts.length <= 4 ? usedProducts : usedProducts.slice(0, 4);

  return (
    <div style={{ width: "100%", margin: "0 auto", padding: "2rem 0" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={showAll ? "all" : "partial"}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={gridVariants}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 32,
          }}
        >
          {visibleProducts.map((product) => (
            <motion.div key={product.id} variants={cardVariants}>
              <ProductCard
                product={product}
                hovered={hovered}
                setHovered={setHovered}
                onAddToCart={() =>
                  addToCart({
                    id: product.id,
                    title: product.title,
                    image: product.image,
                    price: product.price,
                    quantity: 1,
                  })
                }
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      {/* View all products button */}
      {!showAll && usedProducts.length > 4 && showViewAllButton && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
          <Button radius="2px" paddingX="8" background="#DB4444" style={{ padding: "12px 36px", fontWeight: 600, fontSize: 17 }} onClick={() => setShowAll(true)}>
            {t("home.viewAll")}
          </Button>
        </div>
      )}
    </div>
  );
}
