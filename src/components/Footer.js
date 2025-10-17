import React from "react";
const style = {
  color: "red",
  backgroundColor: "black",
  display : "block",
  position : "absolute",
  bottom : "0",
  width : "100%"
};
function Footer(){
    return (
      <div style={style}>
        <h1 className="footer" style={{ color: "red" }}>
          This is Footer
        </h1>
      </div>
    );
}

export default Footer;