import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <header className="navbar">
      <div>
        <h3>Leave Management</h3>
        <span>Real-time MERN dashboard</span>
      </div>

      <div className="nav-user">
        <span>
          {user?.name} <small>{user?.role}</small>
        </span>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
