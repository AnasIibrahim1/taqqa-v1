import Button from "@/components/Button/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'20px' }}>
      <style>{`
        @media (max-width: 600px) {
          h1, button {
            font-size: 15px !important;
          }
        }
      `}</style>
      <h1 style={{ fontSize:'110px',fontWeight:'semibold'}}>404 - Page Not Found</h1>
      <p>Your visited page not found. You may go home page.</p>
      <Button paddingX="0" background="#DB4444" style={{padding:'10px 20px'}}>
      <Link href="/">Go back home</Link>
      </Button>
    </div>
  );
} 