function Display({value}){
    return (
        <div
            style={{
                backgroundColor: '#111',
                color: 'white',
                textAlign: 'right',
                padding: '20px',
                fontSize: '2rem',
                borderBottom: '2px solid #444',
                minHeight: '60px',
                borderRadius: '8px 8px 0 0'
            }}
            >
            {value || "0"}
        </div>
    );
}

export default Display;