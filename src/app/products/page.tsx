"use client";
import Products from "@/components/Products/Products";
import Titles from "@/components/Titles/Titles";
import { products } from "@/data/products";
import { useTranslation } from "@/hooks/useTranslation";

export default function ProductsPage() {
  const { t } = useTranslation();
  return (
    <div style={{width:"100%", display:"flex", flexDirection:"column", gap:32, marginTop:40}}>
      <Titles title={t("home.ourProducts")} />
      <h1 style={{fontSize:36, fontWeight:600, color:"#222", marginBottom:24}}>{t("home.exploreOurProducts")}</h1>
      <Products products={products} alwaysShowAll={true} showViewAllButton={false} />
    </div>
  );
}
