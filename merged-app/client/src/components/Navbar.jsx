import { useState } from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [loginOpen, setLoginOpen] = useState(false);
  const { user, login, logout } = useAuth();

  return (
    <>
      {loginOpen && (
        <Login
          closeLogin={() => setLoginOpen(false)}
          handleLogin={(userData) => {
            login(userData);
            setLoginOpen(false);
          }}
        />
      )}

      <nav className="navbar">
        <Link to="/" className="logo" style={{ textDecoration: "none" }}>
          PIXELSHOW
        </Link>

        <div className="nav-links">
          <Link to="/">
            <button>Home</button>
          </Link>
        </div>

        <div className="nav-right">
          <button className="search">🔍 Search</button>

          {user ? (
            <div className="profile-section">
              <div className="profile">👤 {user.name}</div>
              <button className="logout" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="login" onClick={() => setLoginOpen(true)}>
              Login
            </button>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
