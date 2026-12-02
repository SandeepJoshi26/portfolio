import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { profile } from "../config/portfolio";

const LINKS = [
  ["Home", "/"], ["About", "/about"], ["Skills", "/skills"], ["Projects", "/projects"],
  ["Experience", "/experience"], ["Education", "/education"], ["Certifications", "/certifications"], ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="logo" to="/" onClick={() => setOpen(false)}>
          {profile.fullName.split(" ")[0]}<span>.dev</span>
        </Link>
        <button className="menu-btn" aria-label="Toggle navigation" onClick={() => setOpen((v) => !v)}>☰</button>
        <nav>
          <ul className={`nav-links ${open ? "open" : ""}`}>
            {LINKS.map(([label, to]) => (
              <li key={to}><NavLink to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")} onClick={() => setOpen(false)}>{label}</NavLink></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
