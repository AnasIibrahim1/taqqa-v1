import Link from "next/link";
import Image from "next/image";

interface ArrivalsBoxProps {
  image: string;
  title: string;
  description: string;
  link: string;
}

export default function Arrivals_Box({ image, title, description, link }: ArrivalsBoxProps) {
  return (
    <div className="arrivals-box">
      <Image src={image} alt={title} width={500} height={500} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, padding: "20px", color: "#fff" }}>
        <h4 style={{ fontSize: "20px", fontWeight: "600", color: "#fff" }}>{title}</h4>
        <p>{description}</p>
        <Link href={link} style={{ textDecoration: "underline", color: "#fff" }}>Shop Now</Link>
      </div>
      <style jsx>{`
        .arrivals-box {
          width: 100%;
          height: 50%;
          background-color: #000;
          border-radius: 5px;
          position: relative;
        }
        @media (max-width: 750px) {
          .arrivals-box {
            height: 100%;
          }
        }
      `}</style>
    </div>
  );
}
