import React from "react";

function Display({ value }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "20px",
        marginBottom: "10px",
        fontSize: "24px",
        textAlign: "right",
        width: "200px",
        marginInline: "auto",
      }}
    >
      {value}
    </div>
  );
}

export default Display;
