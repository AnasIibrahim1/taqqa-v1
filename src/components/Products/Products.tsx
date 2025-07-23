"use client"
import React, { useState, useContext } from "react";
import ProductCard from "./ProductCard";
import { CartContext } from "@/app/layout";
import Button from "@/components/Button/Button";

export interface Product {
  id: number;
  image: string;
  title: string;
  price: number;
  oldPrice?: number | null;
  discount: number;
  reviews: number;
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
    image: "/images/product4.jpg",
    title: "Fitness Tracker",
    price: 45,
    oldPrice: 60,
    discount: 25,
    reviews: 20,
  },
  {
    id: 6,
    image: "/images/product4.jpg",
    title: "Fitness Tracker",
    price: 45,
    oldPrice: 60,
    discount: 25,
    reviews: 20,
  },
];

export default function Products({ products }: ProductsProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const { addToCart } = useContext(CartContext);

  // Example for fetching data from API:
  // const [products, setProducts] = useState<Product[]>([]);
  // useEffect(() => {
  //   fetch('/api/products')
  //     .then(res => res.json())
  //     .then(data => setProducts(data));
  // }, []);

  const usedProducts = products && products.length > 0 ? products : defaultProducts;
  const visibleProducts = showAll || usedProducts.length <= 4 ? usedProducts : usedProducts.slice(0, 4);

  return (
    <div style={{ width: "100%", maxWidth: 1200, margin: "0 auto", padding: "2rem 0" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 32,
        }}
      >
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} hovered={hovered} setHovered={setHovered} onAddToCart={addToCart} />
        ))}
      </div>
      {/* View all products button */}
      {!showAll && usedProducts.length > 4 && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
          <Button paddingX="8" background="#DB4444" style={{ padding: "12px 36px", fontWeight: 600, fontSize: 17 }} onClick={() => setShowAll(true)}>
            View all products
          </Button>
        </div>
      )}
    </div>
  );
}
