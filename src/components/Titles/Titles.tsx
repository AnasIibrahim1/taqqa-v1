export default function Titles({title}: {title: string}) {
    return (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
            <span style={{width:"20px", height:"40px",borderRadius:"5px", backgroundColor:"rgba(219, 68, 68, 1)"}}></span>
            <h2 style={{fontSize:"16px", fontWeight:"700", color:"rgba(219, 68, 68, 1)"}}>
                {title}
            </h2>
        </div>
    )
}