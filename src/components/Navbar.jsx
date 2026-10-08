import { Link, NavLink, useLocation } from "react-router-dom";
import { CarFront, Heart, KeyRound, LogIn, LogOut, Menu, Plus, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";

function Navbar() {
  const location = useLocation();
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const [savedCount, setSavedCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const syncUser = () => setUser(JSON.parse(localStorage.getItem("user") || "null"));
    window.addEventListener("storage", syncUser);
    window.addEventListener("autoverse-auth", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("autoverse-auth", syncUser);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadSavedCount() {
      if (!user?.id) {
        setSavedCount(0);
        return;
      }
      try {
        const res = await api.get(`/wishlists?userId=${encodeURIComponent(user.id)}`);
        if (!cancelled) setSavedCount(res.data.length);
      } catch {
        if (!cancelled) setSavedCount(0);
      }
    }
    loadSavedCount();
    window.addEventListener("autoverse-saved-updated", loadSavedCount);
    return () => {
      cancelled = true;
      window.removeEventListener("autoverse-saved-updated", loadSavedCount);
    };
  }, [user?.id, location.pathname]);

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={close}>
        <span className="brand-mark"><CarFront size={19} /></span>
        <span>Auto<span>Verse</span></span>
      </Link>

      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/cars" onClick={close}>Explore</NavLink>
        <NavLink to="/cars?category=SUV" onClick={close}>SUVs</NavLink>
        <NavLink to="/cars?brand=Jaguar" onClick={close}>Jaguar</NavLink>
        {user && (
          <NavLink to="/wishlist" onClick={close} className="saved-nav-link">
            <Heart size={14} /> Saved <span className="saved-count">{savedCount}</span>
          </NavLink>
        )}
        {user && <NavLink to="/rentals" onClick={close}><KeyRound size={14} /> Rentals</NavLink>}
        {user && <NavLink to="/add-car" onClick={close}><Plus size={14} /> Add Vehicle</NavLink>}
      </nav>

      <div className="nav-auth">
        {user ? (
          <>
            <span className="welcome"><UserRound size={14} /> {user.name}</span>
            <Link className="nav-button outline" to="/logout"><LogOut size={14} /> Logout</Link>
          </>
        ) : (
          <>
            <Link className="nav-button outline" to="/login"><LogIn size={14} /> Login</Link>
            <Link className="nav-button" to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
