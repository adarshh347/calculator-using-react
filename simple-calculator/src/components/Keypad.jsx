import Button from "./Button"

const buttons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "C", "+",
  "⌫", "="
];

function Keypad({onButtonClick}){
    return (
        <div
        style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '10px',
            backgroundColor: '#333',
            padding: '10px',
            borderRadius: '0 0 8px 8px'
        }}
        >
            {buttons.map((label)=>(
                <Button/>                
            ))}

        </div>

    );
}

export default Keypad;