import {useState, useEffect} from "react";
import Display from "./components/Display";
import Keypad  from "./components/Keypad";

function App(){
    const [input,setInput]= useState("");

    const handleButtonClick = (value) => {
        if(value==="C"){
            setInput("");
        } else if(value ===  "⌫"){
            setInput((prev)=> prev.slice(0,-1)); 
        } else if(value==="="){
            try{
                if (/^[0-9+\-*/.]+$/.test(input)){
                    const result = eval(input);
                    setInput(result.toString());
                } else setInput("Error");

            } catch{
                setInput("Error");
            }
        } else {
            setInput((prev)=>prev+value);
        }
    };

    // keyboard support

    useEffect(()=>{
        const handleKey = (e) =>{
            const key = e.key;
            if((key>="0" && key<="9") || ["+", "-", "*", "/", "."].includes(key)){
                setInput((prev)=> prev+key);
            } else if(key === "Enter") handleButtonClick("=");
            else if (key === "Backspace") handleButtonClick("⌫");
            else if (key === "Escape") handleButtonClick("C");
        };

        window.addEventListener("keydown", handleKey);
    })

}

export default App;