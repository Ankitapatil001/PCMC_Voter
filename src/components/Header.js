import React from "react";
import "./Header.css";
import logo from "../assets/logo.jpg";

function Header() {
  return (
    <header className="header">
      {/* LEFT : LOGO */}
      <div className="header-left">
        <img src={logo} alt="PCMC Logo" className="logo" />
      </div>

      {/* CENTER : TITLE */}
      <div className="header-center">
        PCMC Smart Voter Intelligence Platform
      </div>

      {/* RIGHT : BUTTON */}
      {/* <div className="header-right">
        <button className="marathi-header-btn">
          मराठी
        </button>
      </div> */}
    </header>
  );
}

export default Header;
