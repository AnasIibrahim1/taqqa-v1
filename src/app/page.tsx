import Ads from "@/components/AdsBox/Ads";
import Box from "@/components/Box/Box";
import GoUp from "@/components/GoUp/GoUp";
import Pagination from "@/components/Pagination/Pagination";
import Products from "@/components/Products/Products";
import Sidebar from "@/components/Sidebar/Sidebar";
import Timer from "@/components/Timer/Timer";
import Titles from "@/components/Titles/Titles";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
const boxList = [
  {
    title: "Hello World",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
  },
  {
    title: "Box 2",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 6h18M3 18h18"/>
      </svg>
    ),
  },
  {
    title: "Box 2",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 6h18M3 18h18"/>
      </svg>
    ),
  },
  {
    title: "Box 2",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 6h18M3 18h18"/>
      </svg>
    ),
  },
  {
    title: "Box 2",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 6h18M3 18h18"/>
      </svg>
    ),
  },
  {
    title: "Box 2",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 6h18M3 18h18"/>
      </svg>
    ),
  },
  {
    title: "Box 2",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M3 6h18M3 18h18"/>
      </svg>
    ),
  },
];

  const adsImages = [
    "/images/ads.png",
    "/images/ads.png",
    "/images/ads.png",
    "/images/ads.png",
  ];
  const adsImage = [
    "/images/ad.png",
  ];


    
  return (
   <>
   <div style={{display:"flex", flexDirection:"row", alignItems:"center", flexWrap:"wrap", gap:"20px"}}>
   <Sidebar />
   <Ads adsImages={adsImages} width="70%" responsiveWidth="100%"/>
   </div>
   <Timer days={3} />
   <Products />
   <Titles title="Hello World" />
   {/* <Box icon={<svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>} title="Hello World" /> */}
   <Pagination pageSize={6}>
   {boxList.map((box, idx) => (
  <Box key={idx} icon={box.icon} title={box.title} />
))}
</Pagination>
   <div style={{width:"100%", height:"350px", backgroundColor:"#eee", borderRadius:"16px", overflow:"hidden"}}>
   <Ads adsImages={adsImage} width="100%" responsiveWidth="100%"/>
   </div>
   <GoUp />
   </>
  );
}
