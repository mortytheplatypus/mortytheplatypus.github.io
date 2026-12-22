import React from "react";
import "./Navbar.css";
import { TabContainer } from "../TabContainer";

export const Navbar = () => {
  return (
    <nav className="navbar glass-card">
      <button className="hello" onClick={() => {
        window.location.href = "/";
      }}>
        Al Amru Bil Maruf
      </button>

      <div className="tabs">
        <TabContainer />
      </div>

    </nav>
  );
};
