export default function Button({children, paddingX, background, style, onClick}: {children: React.ReactNode, paddingX: string, background: string, style?: React.CSSProperties, onClick?: React.MouseEventHandler<HTMLButtonElement>}) {
  return (
    <button
    style={{
        backgroundColor: background,
        color: "white",
        padding: `12px ${paddingX}px`,
        borderRadius: 10,
        fontWeight: 600,
        fontSize: 17,
        cursor: "pointer",
        ...style
    }} onClick={onClick}>{children}</button>
  );
}