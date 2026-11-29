
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = ({ isActive }) =>
    `block py-2 transition ${
      isActive
        ? "text-blue-600 font-bold"
        : "text-slate-600 hover:text-blue-600"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-20 flex justify-between items-center">

          <Link
            to="/"
            onClick={closeMenu}
            className="text-2xl font-bold text-blue-700"
          >
            Mini Store.
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" end className={navStyle}>
              Home
            </NavLink>

            <NavLink to="/products" className={navStyle}>
              Products
            </NavLink>

            <NavLink to="/about" className={navStyle}>
              About
            </NavLink>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-slate-700"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-4 flex flex-col gap-2">

            <NavLink to="/" end className={navStyle} onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/products" className={navStyle} onClick={closeMenu}>
              Products
            </NavLink>

            <NavLink to="/about" className={navStyle} onClick={closeMenu}>
              About
            </NavLink>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
