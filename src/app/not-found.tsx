import Button from "@/components/Button/Button";

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'space-between', gap:'20px' }}>
      <h1 style={{ fontSize:'110px',fontWeight:'semibold'}}>404 - Page Not Found</h1>
      <p>Your visited page not found. You may go home page.</p>
      <Button paddingX="" background="#DB4444" style={{padding:'15px 50px'}}>
      <a href="/">Go back home</a>
      </Button>
    </div>
  );
} 