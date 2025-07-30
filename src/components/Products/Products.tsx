"use client"
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button/Button";
import { AnimatePresence, motion } from "framer-motion";
import { products as defaultProducts } from "@/data/products";
import { useTranslation } from "@/hooks/useTranslation";
import { useRouter } from "next/navigation";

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
  viewAllLink?: string;
  alwaysShowAll?: boolean;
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

export default function Products({ products, showViewAllButton = false, viewAllLink, alwaysShowAll = false }: ProductsProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const [hovered, setHovered] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const { addToCart } = useCart();

  const usedProducts = products && products.length > 0 ? products : defaultProducts;
  const visibleProducts = alwaysShowAll ? usedProducts : (showAll || usedProducts.length <= 4 ? usedProducts : usedProducts.slice(0, 4));

  const handleViewAllClick = () => {
    if (viewAllLink) {
      router.push(viewAllLink);
    } else {
      setShowAll(true);
    }
  };

  return (
    <div style={{ width: "100%", margin: "0 auto", padding: "2rem 0" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={showAll || alwaysShowAll ? "all" : "partial"}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={gridVariants}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 280px))",
            gap: 32,
            justifyContent: "center",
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
      {!alwaysShowAll && !showAll && usedProducts.length > 4 && showViewAllButton && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
          <Button radius="2px" paddingX="8" background="#DB4444" style={{ padding: "12px 36px", fontWeight: 600, fontSize: 17 }} onClick={handleViewAllClick}>
            {t("home.viewAllProducts")}
          </Button>
        </div>
      )}
    </div>
  );
}
