"use client";
import { useParams } from "next/navigation";
import { products, flashSales, bestSelling } from "@/data/products";
import Products from "@/components/Products/Products";
import Titles from "@/components/Titles/Titles";
import { useTranslation } from "@/hooks/useTranslation";

export default function CategoryPage() {
  const { t } = useTranslation();
  const params = useParams();
  const category = decodeURIComponent(params.category as string);
  
  // Combine all products from different arrays
  const allProducts = [...products, ...flashSales, ...bestSelling];
  const filtered = allProducts.filter(p => p.category === category);

  // Map category names to their translated display names
  const categoryDisplayNames: Record<string, string> = {
    "Phones": t("home.phones"),
    "Computers": t("home.computers"),
    "SmartWatches": t("home.smartWatches"),
    "Camera": t("home.camera"),
    "HeadPhones": t("home.headPhones"),
    "Gaming": t("home.gaming"),
  };

  const displayName = categoryDisplayNames[category] || category;

  return (
    <div style={{width:"100%", display:"flex", flexDirection:"column", gap:32, marginTop:40}}>
      <Titles title={displayName} />
      <h1 style={{fontSize:36, fontWeight:600, color:"#222", marginBottom:24}}>{displayName} {t("common.products")}</h1>
      {filtered.length > 0 ? (
        <Products products={filtered} alwaysShowAll={true} showViewAllButton={false} />
      ) : (
        <div style={{textAlign: "center", padding: "40px", color: "#666"}}>
          {t("common.noProductsFound")}
        </div>
      )}
    </div>
  );
}