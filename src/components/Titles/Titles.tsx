import Link from "next/link";

interface TitlesProps {
  title: string;
  buttonText?: string;
  buttonLink?: string;
  buttonContent?: React.ReactNode;
  buttonColor?: string;
  buttonTextColor?: string;
  buttonBorder?: string;
  buttonRadius?: string;
}

export default function Titles({ title, buttonText, buttonLink, buttonContent, buttonColor, buttonTextColor, buttonBorder, buttonRadius }: TitlesProps) {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      gap: '10px',
      width: '100%'
    }}>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
        <span style={{
          width: "20px", 
          height: "40px",
          borderRadius: "5px", 
          backgroundColor: "rgba(219, 68, 68, 1)"
        }}></span>
        <h2 style={{
          fontSize: "16px", 
          fontWeight: "700", 
          color: "rgba(219, 68, 68, 1)"
        }}>
          {title}
        </h2>
      </div>
      
      {(buttonText || buttonContent) && buttonLink && (
        <Link href={buttonLink}>
          <button style={{
            padding: '8px 16px',
            backgroundColor: buttonColor,
            color: buttonTextColor,
            border: buttonBorder,
            borderRadius: buttonRadius,
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            width: '150px',
            height: '40px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(185, 58, 58, 1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(219, 68, 68, 1)';
          }}
          >
            {buttonContent || buttonText}
          </button>
        </Link>
      )}
    </div>
  );
}