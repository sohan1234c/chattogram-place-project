import React from "react";
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink to="/" className="brand">Chattogram<span>Places</span></NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/items" className={linkClass}>Places</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
        </div>
      </nav>
    </header>
  );
}
