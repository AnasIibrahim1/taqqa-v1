"use client"
import Ads from "@/components/AdsBox/Ads";
import Arrivals_Box from "@/components/Box/Arrivals_Box";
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
    title: "Phones",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
  },
  {
    title: "Computers",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    title: "SmartWatches",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="3"/>
        <path d="M9 2h6"/>
        <path d="M9 22h6"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
  },
  {
    title: "Camera",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
  },
  {
    title: "HeadPhones",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
      </svg>
    ),
  },
  {
    title: "Gaming",
    icon: (
      <svg width="50" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2"/>
        <path d="M6 12h4"/>
        <path d="M8 10v4"/>
        <circle cx="17" cy="12" r="1"/>
        <circle cx="15" cy="10" r="1"/>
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

  // Featured grid items data
  const featuredArrivals = [
    {
      image: "/images/plays.png",
      title: "Playstation 5",
      description: "Black and White version of the PS5 coming out on sale.",
      link: "/shop/ps5"
    },
    {
      image: "/images/wom.jpg",
      title: "T-shirt",
      description: "Trendy t-shirts for all seasons.",
      link: "/shop/tshirt"
    },
    {
      image: "/images/mic.png",
      title: "Wireless Headphones",
      description: "Experience the best sound quality.",
      link: "/shop/headphones"
    },
    {
      image: "/images/barv.png",
      title: "Smart Watch",
      description: "Stay connected on the go.",
      link: "/shop/smartwatch"
    }
  ];


    
  return (
   <>
   {/* Landing Section */}
   <div style={{display:"flex", flexDirection:"row", alignItems:"center", flexWrap:"wrap", gap:"20px"}}>
   <Sidebar />
   <Ads adsImages={adsImages} width="70%" responsiveWidth="100%" />
   </div>

    {/* Today's Deals */}
    <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px", marginTop:"100px"}}>
<Titles title="Today's" />
    <div style={{width:"100%", display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"20px"}}>
      <h1 style={{fontSize:"36px", fontWeight:"600", color:"#222"}}>Flash Sales</h1>
      <Timer days={3} />
    </div>
      <div style={{width:"100%", display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"20px"}}>
        <Products />
      </div>
    <hr style={{width:"100%", border:"1px solid #eee", margin:"20px 0"}} />
    </div>
    
        {/* Categories */}
        <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px", marginTop:"100px"}}>
<Titles title="Categories" />
      <h1 style={{fontSize:"36px", fontWeight:"600", color:"#222"}}>Browse By Category</h1>
      <div style={{width:"100%"}}>
      <Pagination pageSize={6}>
        {boxList.map((box, idx) => (
          <Box key={idx} icon={box.icon} title={box.title} />
        ))}
      </Pagination>
      </div>
    <hr style={{width:"100%", border:"1px solid #eee", margin:"20px 0"}} />
    </div>

    {/* Best Selling Products */}
    <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px", marginTop:"100px"}}>
<Titles title="This Month" />
<h1 style={{fontSize:"36px", fontWeight:"600", color:"#222"}}>Best Selling Products</h1>
    <div style={{width:"100%", display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"20px"}}>
      <Products />
    </div>
    </div>

    {/* Ads Section */}
    <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px"}}>
      <Ads adsImages={adsImage} width="100%" height="450px" responsiveWidth="100%"/>
    </div>

        {/* Our Products */}
        <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px", marginTop:"100px"}}>
<Titles title="Our Products" />
<h1 style={{fontSize:"36px", fontWeight:"600", color:"#222"}}>Explore Our Products</h1>
    <div style={{width:"100%", display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"20px"}}>
      <Products />
    </div>
    </div>

            {/* Featured Products */}
            <div style={{width:"100%", display:"flex", flexDirection:"column", flexWrap:"wrap", gap:"20px", marginTop:"100px",}}>
<Titles title="Featured" />
<h1 style={{fontSize:"36px", fontWeight:"600", color:"#222"}}>New Arrivals</h1>
<div className="parent">
  <div className="div1">
    <Arrivals_Box {...featuredArrivals[0]} />
  </div>
  <div className="div2">
    <Arrivals_Box {...featuredArrivals[1]} />
  </div>
  <div className="div3">
    <Arrivals_Box {...featuredArrivals[2]} />
  </div>
  <div className="div4">
    <Arrivals_Box {...featuredArrivals[3]} />
  </div>
</div>
    </div>

{/* Specials*/}
<div style={{width:"100%", display:"flex", flexDirection:"row", justifyContent:"space-around", alignItems:"center", flexWrap:"wrap", marginBottom:"100px"}}>
<div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
<div style={{padding:"15px", backgroundColor:"rgba(47, 46, 48, 0.3)", borderRadius:"50%", display:"flex", justifyContent:"center", alignItems:"center"}}>
<div style={{width:"fit-content", height:"fit-content", backgroundColor:"#000", borderRadius:"50%", overflow:"hidden", padding:"5px"}}>
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/>
        <circle cx="6.5" cy="16.5" r="2.5"/>
        <circle cx="16.5" cy="16.5" r="2.5"/>
      </svg>
    </div>
</div>
<h3 style={{fontSize:"20px", fontWeight:"600", color:"#222"}}>FREE AND FAST DELIVERY</h3>
<p style={{fontSize:"14px", fontWeight:"400", color:"#222"}}>Free delivery for all orders over $140</p>
</div>
<div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
<div style={{padding:"15px", backgroundColor:"rgba(47, 46, 48, 0.3)", borderRadius:"50%", display:"flex", justifyContent:"center", alignItems:"center"}}>
<div style={{width:"fit-content", height:"fit-content", backgroundColor:"#000", borderRadius:"50%", overflow:"hidden", padding:"5px"}}>
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/>
        <circle cx="6.5" cy="16.5" r="2.5"/>
        <circle cx="16.5" cy="16.5" r="2.5"/>
      </svg>
    </div>
</div>
<h3 style={{fontSize:"20px", fontWeight:"600", color:"#222"}}>24/7 CUSTOMER SERVICE</h3>
<p style={{fontSize:"14px", fontWeight:"400", color:"#222"}}>Friendly 24/7 customer support</p>
</div>
<div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
<div style={{padding:"15px", backgroundColor:"rgba(47, 46, 48, 0.3)", borderRadius:"50%", display:"flex", justifyContent:"center", alignItems:"center"}}>
<div style={{width:"fit-content", height:"fit-content", backgroundColor:"#000", borderRadius:"50%", overflow:"hidden", padding:"5px"}}>
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/>
        <circle cx="6.5" cy="16.5" r="2.5"/>
        <circle cx="16.5" cy="16.5" r="2.5"/>
      </svg>
    </div>
</div>
<h3 style={{fontSize:"20px", fontWeight:"600", color:"#222"}}>MONEY BACK GUARANTEE</h3>
<p style={{fontSize:"14px", fontWeight:"400", color:"#222"}}>We reurn money within 30 days</p>
</div>
</div>


<GoUp />
    <style jsx>{`
.parent {
width: 100%;
height: 50%;
margin: 0 auto;
gap: 20px;
display: grid;
grid-template-columns: repeat(4, 1fr) 0;
grid-template-rows: repeat(5, 1fr);

}

.div1 { grid-area: 1 / 1 / 6 / 3; }
.div2 { grid-area: 1 / 3 / 3 / 5; }
.div3 { grid-area: 2 / 3 / 5 / 4; }
.div4 { grid-area: 2 / 4 / 5 / 5; }

      @media (max-width: 768px) {
        .parent {
          grid-template-columns: 1fr;
          grid-template-rows: repeat(4, 300px);
          height: auto;
        }
        
        .div1, .div2, .div3, .div4 {
          grid-area: auto;
        }
      }
    `}</style>
   </>
   
  );
}
{/*

*/}
{/* 

   <Timer days={3} />
   <Products />
   <Titles title="Hello World" />
   <Pagination pageSize={6}>
   {boxList.map((box, idx) => (
  <Box key={idx} icon={box.icon} title={box.title} />
))}
</Pagination>
   <div style={{width:"100%", height:"350px", backgroundColor:"#eee", borderRadius:"16px", overflow:"hidden"}}>
   <Ads adsImages={adsImage} width="100%" responsiveWidth="100%"/>
   </div>
   <GoUp />
*/}