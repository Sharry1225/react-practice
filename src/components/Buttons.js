import React from "react";

function Buttons({ onButtonClick }) {
  const buttonStyle = {
    width: "50px",
    height: "50px",
    margin: "5px",
    fontSize: "18px",
    borderRadius: "6px",
    cursor: "pointer",
  };

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "+",
    "=",
    "C",
  ];

  return (
    <div style={{ textAlign: "center" }}>
      {buttons.map((btn) => (
        <button
          key={btn}
          style={buttonStyle}
          onClick={() => onButtonClick(btn)}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}

export default Buttons;
