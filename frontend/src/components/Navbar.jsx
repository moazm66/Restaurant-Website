import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Menu,
  X,
  Utensils,
  LogOut,
  ClipboardList,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { logoutUser } from "../services/authService";

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  const links = [
    ["Home", "/"],
    ["Menu", "/menu"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  function handleLogout() {
    logoutUser();
    setOpen(false);
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/">
          <span className="brand-icon">
            <Utensils size={20} />
          </span>
          Taste<span>Hub.</span>
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links show" : "nav-links"}>
          {links.map(([name, path]) => (
            <NavLink
              onClick={() => setOpen(false)}
              end={path === "/"}
              key={path}
              to={path}
            >
              {name}
            </NavLink>
          ))}

          {token && (
            <NavLink to="/my-orders" onClick={() => setOpen(false)}>
              My Orders
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {!token ? (
            <>
              <Link className="auth-link" to="/login">
                Login
              </Link>

              <Link className="auth-button" to="/register">
                Sign Up
              </Link>
            </>
          ) : (
            <button className="auth-link" onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>
          )}

          <Link className="cart-link" to="/cart">
            <ShoppingBag size={19} />
            <span>Cart</span>
            <b>{count}</b>
          </Link>
        </div>
      </div>
    </header>
  );
}
