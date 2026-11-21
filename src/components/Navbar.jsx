
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Bookmark, PenLine } from "lucide-react";

const links = [
  { label: "Home", path: "/" },
  { label: "Explore", path: "/explore" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          brand<span>knew.</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/bookmarks"
            className="nav-mobile-link"
            onClick={closeMenu}
          >
            <Bookmark size={15} /> Bookmarks
          </Link>

          <Link
            to="/write"
            className="nav-write-mobile"
            onClick={closeMenu}
          >
            <PenLine size={15} /> Start writing
          </Link>
        </nav>

        <div className="nav-actions">
          <Link to="/bookmarks" className="nav-bookmark" aria-label="Bookmarks">
            <Bookmark size={18} strokeWidth={1.7} />
          </Link>

          <Link to="/write" className="btn nav-write">
            <PenLine size={15} />
            Write a story
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}
