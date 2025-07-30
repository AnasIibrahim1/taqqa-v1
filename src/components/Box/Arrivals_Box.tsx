import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";


interface ArrivalsBoxProps {
  image: string;
  title: string;
  description: string;
  link: string;
}

export function Arrivals_Box({ image, title, description, link }: ArrivalsBoxProps) {
  const { currentLanguage } = useLanguage();
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#000", borderRadius: "5px", position: "relative" }}>
      <Image src={image} alt={title} width={500} height={500} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", bottom: 0, [currentLanguage === 'ar' ? 'left' : 'left']: 0, padding: "20px", color: "#fff", direction: currentLanguage === 'ar' ? 'ltr' : 'inherit' }}>
        <h4 style={{ fontSize: "20px", fontWeight: "600", color: "#fff" }}>{title}</h4>
        <p>{description}</p>
        <Link href={link} style={{ textDecoration: "underline", color: "#fff" }}>Shop Now</Link>
      </div>
    </div>
  );
}

interface ArrivalsGridProps {
  list: ArrivalsBoxProps[];
}

export function ArrivalsGrid({ list }: ArrivalsGridProps) {
  return (
    <>
      <div className="arrivals-grid">
        <div className="item1">
          <Arrivals_Box {...list[0]} />
        </div>
        <div className="item2">
          <Arrivals_Box {...list[1]} />
        </div>
        <div className="item3">
          <Arrivals_Box {...list[2]} />
        </div>
        <div className="item4">
          <Arrivals_Box {...list[3]} />
        </div>
      </div>
      <style jsx>{`
        .arrivals-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, 1fr);
          gap: 20px;
          width: 100%;
          height: 800px;
        }
        .item1 { grid-column: 1 / 3; grid-row: 1 / 3; }
        .item2 { grid-column: 3 / 5; grid-row: 1 / 2; }
        .item3 { grid-column: 3 / 4; grid-row: 2 / 3; }
        .item4 { grid-column: 4 / 5; grid-row: 2 / 3; }

        @media (max-width: 900px) {
          .arrivals-grid {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(4, 1fr);
            height: auto;
          }
          .item1, .item2, .item3, .item4 {
            grid-column: auto !important;
            grid-row: auto !important;
          }
        }
      `}</style>
    </>
  );
}
