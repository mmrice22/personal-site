import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import mIcon from "../assets/letter-m.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const resizeTimer = useRef<number | null>(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleResize = () => {
      setIsResizing(true);
      if (resizeTimer.current !== null) {
        clearTimeout(resizeTimer.current);
      }
      resizeTimer.current = window.setTimeout(() => {
        setIsResizing(false);
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={mIcon} className="icon-size-24" />
        </NavLink>

        <ul
          className={`nav-menu ${menuOpen ? "active" : ""} ${
            isResizing ? "no-transition" : ""
          }`}
        >
          <li className="nav-item">
            <NavLink to="/" className="nav-link" onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/experience" className="nav-link" onClick={closeMenu}>
              Experience
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/projects" className="nav-link" onClick={closeMenu}>
              Projects
            </NavLink>
          </li>
        </ul>
        <button
          className="menu-icon"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
