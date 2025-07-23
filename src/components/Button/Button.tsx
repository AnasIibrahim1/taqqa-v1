export default function Button({children, paddingX = "", background = "", style}: {children: React.ReactNode, paddingX: string, background: string, style?: React.CSSProperties}) {
  return (
    <button className={`bg-[${background}] text-white py-2 px-${paddingX} rounded-md`} style={style}>{children}</button>
  );
}