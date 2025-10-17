import { Link } from "react-router-dom";
function Navbar() {
  const navStyle = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginBottom: "20px",
    color : "#ffffff",
    backgroundColor : "black",
    width : "100%",
    height : "50px"
  };

  return (
    <nav style={navStyle}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/displaycal">Display</Link>
    </nav>
  );
}

export default Navbar;