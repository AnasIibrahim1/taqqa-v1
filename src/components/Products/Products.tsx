"use client"
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button/Button";
import { AnimatePresence, motion } from "framer-motion";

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
}

const defaultProducts: Product[] = [
  {
    id: 1,
    image: "/images/car.svg",
    title: "Wireless Headphones",
    price: 120,
    oldPrice: 150,
    discount: 20,
    reviews: 12,
    colors: ['#EEFF61', '#DB4444']
  },
  {
    id: 2,
    image: "/images/Playstation.svg",
    title: "Smart Watch",
    price: 80,
    oldPrice: 100,
    discount: 20,
    reviews: 8,
  },
  {
    id: 3,
    image: "/images/tgmel.svg",
    title: "Bluetooth Speaker",
    price: 60,
    oldPrice: null,
    discount: 0,
    reviews: 5,
  },
  {
    id: 4,
    image: "/images/tshirt.svg",
    title: "Fitness Tracker",
    price: 45,
    oldPrice: 60,
    discount: 25,
    reviews: 20,
  },
   {
    id: 5,
    image: "/images/car.svg",
    title: "Wireless Headphones",
    price: 120,
    oldPrice: 150,
    discount: 20,
    reviews: 12,
  },
  {
    id: 6,
    image: "/images/Playstation.svg",
    title: "Smart Watch",
    price: 80,
    oldPrice: 100,
    discount: 20,
    reviews: 8,
  },
  {
    id: 7,
    image: "/images/tgmel.svg",
    title: "Bluetooth Speaker",
    price: 60,
    oldPrice: null,
    discount: 0,
    reviews: 5,
  },
  {
    id: 8,
    image: "/images/tshirt.svg",
    title: "Fitness Tracker",
    price: 45,
    oldPrice: 60,
    discount: 25,
    reviews: 20
  },
  {
    id: 9,
    image: "/images/car.svg",
    title: "Wireless Headphones",
    price: 120,
    oldPrice: 150,
    discount: 20,
    reviews: 12,
  },
  {
    id: 10,
    image: "/images/Playstation.svg",
    title: "Smart Watch",
    price: 80,
    oldPrice: 100,
    discount: 20,
    reviews: 8,
  },
  {
    id: 11,
    image: "/images/tgmel.svg",
    title: "Bluetooth Speaker",
    price: 60,
    oldPrice: null,
    discount: 0,
    reviews: 5,
  },
  {
    id: 12,
    image: "/images/tshirt.svg",
    title: "Fitness Tracker",
    price: 45,
    oldPrice: 60,
    discount: 25,
    reviews: 20,
    
  },
];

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

export default function Products({ products }: ProductsProps) {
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
      {!showAll && usedProducts.length > 4 && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
          <Button radius="2px" paddingX="8" background="#DB4444" style={{ padding: "12px 36px", fontWeight: 600, fontSize: 17 }} onClick={() => setShowAll(true)}>
            View all products
          </Button>
        </div>
      )}
    </div>
  );
}
