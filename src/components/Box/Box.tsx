"use client"
import Link from "next/link";
export default function Box({icon, title, displayTitle, link}: {icon: React.ReactNode, title: string, displayTitle?: string, link?: string}) {
        const content = (    
            <>
            <div 
            style={{
                width:"170px", 
                height:"145px", 
                backgroundColor:"white", 
                borderRadius:"5px", 
                border:"1px solid rgba(0, 0, 0, 0.3)", 
                display:"flex", 
                flexDirection:"column", 
                justifyContent:"center", 
                alignItems:"center",
                transition: "all 0.3s ease",
                cursor: "pointer"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(219, 68, 68, 1)";
                e.currentTarget.style.color = "white";
                const svg = e.currentTarget.querySelector('svg');
                if (svg) {
                    svg.style.stroke = "white";
                }
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "white";
                e.currentTarget.style.color = "black";
                const svg = e.currentTarget.querySelector('svg');
                if (svg) {
                    svg.style.stroke = "currentColor";
                }
            }}
        >
            {icon}
            <h4 style={{fontSize:"16px"}}>{displayTitle || title}</h4>
        </div>
        </>
    );
    return link ? <Link href={link}>{content}</Link> : content;
}