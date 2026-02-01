import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { token, role, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className={`navbar ${location.pathname === "/" ? "home-nav" : ""}`}>
      <h2 className="logo">ShopEase</h2>

      <div className="nav-links">
        {/* ===== NOT LOGGED IN ===== */}
        {!token && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-primary">
              Register
            </Link>
          </>
        )}

        {/* ===== LOGGED IN ===== */}
        {token && (
          <>
            <Link to="/">Home</Link>

            {role === "USER" && (
              <>
                <Link to="/products">Products</Link>
                <Link to="/cart">Cart</Link>
                <Link to="/orders">My Orders</Link>
              </>
            )}

            {role === "ADMIN" && (
              <>
                <Link to="/admin">Admin Products</Link>
                <Link to="/admin/orders">Admin Orders</Link>
              </>
            )}

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;



