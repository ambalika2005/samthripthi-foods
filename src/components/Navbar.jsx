import { useState } from "react";
import { ShoppingBag, Menu, X, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const { cartCount } = useCart();

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Wholesale", href: "/wholesale" },
  ];

  return (
    <nav className="navbar">

      {/* BRAND LOGO */}
      <Link to="/" className="brand">
        <div className="brand-logo">S</div>
        <div>
          <h2>SAMTHRIPTHI</h2>
          <span>FOOD PRODUCTS</span>
        </div>
      </Link>

      {/* NAVIGATION LINKS */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* RIGHT SIDE ACTIONS */}
      <div className="nav-actions">

        <button
          className="language-btn"
          onClick={() =>
            setLanguage(language === "EN" ? "ML" : "EN")
          }
        >
          <Globe size={17} /> {language}
        </button>

        <Link to="/cart" className="cart-icon">
  <ShoppingBag size={22} />

  {cartCount > 0 && (
    <span className="cart-badge">{cartCount}</span>
  )}
</Link>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;