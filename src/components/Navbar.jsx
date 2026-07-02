import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <span>⚖️</span>
        <span className="nav-logo-text">LexNaija</span>
      </Link>
      <div className="nav-links">
        <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/about" className={pathname === "/about" ? "active" : ""}>About</Link>
        <Link to="/chat" className="nav-cta">Ask LexNaija</Link>
      </div>
    </nav>
  );
}
