export default function Button({children, paddingX, background, style, onClick, radius}: {children: React.ReactNode, paddingX: string, background: string, style?: React.CSSProperties, onClick?: React.MouseEventHandler<HTMLButtonElement>, radius?: string}) {
  return (
    <button
    style={{
        backgroundColor: background,
        color: "white",
        padding: `12px ${paddingX}px`,
        borderRadius: radius,
        fontWeight: 600,
        fontSize: 17,
        cursor: "pointer",
        ...style
    }} onClick={onClick}>{children}</button>
  );
}