import Display from "../components/Display";
import Buttons from "../components/Buttons";
import { useState } from "react";
function Displaycal(){
    const [input, setInput] = useState("");

    const handleButtonClick = (btn) => {
      if (btn === "C") {
        setInput("");
      } else if (btn === "=") {
        try {
          const result = Function(`return ${input}`)();
          setInput(String(result));
        } catch {
          setInput("Error");
        }
      } else {
        setInput((prev) => prev + btn);
      }
    };

    return (
      <div style={{ marginTop: "50px", textAlign: "center" }}>
        <h1>🧮 React Calculator</h1>
        <Display value={input} />
        <Buttons onButtonClick={handleButtonClick} />
      </div>
    );
}

export default Displaycal;