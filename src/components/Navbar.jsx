import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <span>⚖️</span>
        <span className="nav-logo-text">LexNaija</span>
      </Link>

      <div className="nav-links">
        <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/about" className={pathname === "/about" ? "active" : ""}>About</Link>
        <Link to="/find-help" className={pathname === "/find-help" ? "active" : ""}>Find Legal Help</Link>
        {user && (
          <Link to="/chat" className={pathname === "/chat" ? "active" : ""}>My Chats</Link>
        )}
        <Link to="/chat" className="nav-cta">Ask LexNaija</Link>
      </div>

      <div className="nav-auth">
        {user ? (
          <>
            <span className="nav-user">{user.displayName || user.email}</span>
            <button className="nav-btn-outline" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-btn-outline">Log in</Link>
            <Link to="/login?mode=register" className="nav-btn-gold">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}