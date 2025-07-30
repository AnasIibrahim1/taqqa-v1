"use client";
import Products from "@/components/Products/Products";
import Titles from "@/components/Titles/Titles";
import Timer from "@/components/Timer/Timer";
import { flashSales } from "@/data/products";
import { useTranslation } from "@/hooks/useTranslation";

export default function FlashSalesPage() {
  const { t } = useTranslation();
  return (
    <div style={{width:"100%", display:"flex", flexDirection:"column", gap:32, marginTop:40}}>
      <Titles title={t("home.flashSales")} />
      <div style={{display:"flex", alignItems:"center", gap:20, marginBottom:24}}>
        <h1 style={{fontSize:36, fontWeight:600, color:"#222"}}>{t("home.flashSales")}</h1>
        <Timer days={3} />
      </div>
      <Products products={flashSales} alwaysShowAll={true} showViewAllButton={false} />
    </div>
  );
}
