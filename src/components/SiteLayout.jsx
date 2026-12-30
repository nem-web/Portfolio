import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import TransitionLink from "./TransitionLink";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/ideas", label: "Ideas" },
  { to: "/about", label: "About" },
];

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <TransitionLink className="brand" to="/" aria-label="NEM Web home">
          <span className="brand-mark">N</span><span>NEM <em>WEB</em></span>
        </TransitionLink>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? "×" : "☰"}
        </button>
        <nav id="main-navigation" className={menuOpen ? "nav-links nav-links--open" : "nav-links"} aria-label="Main navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} viewTransition className={({ isActive }) => isActive ? "nav-link nav-link--active" : "nav-link"}>{link.label}</NavLink>)}
          <NavLink className="nav-contact" to="/contact" viewTransition>Get in touch <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </header>
      <Outlet />
      <footer className="site-footer page-wrap">
        <TransitionLink className="brand brand--footer" to="/"><span className="brand-mark">N</span><span>NEM <em>WEB</em></span></TransitionLink>
        <p>Projects, ideas, and other works in progress.</p>
        <a href="https://nemweb.store">nemweb.store <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  );
}
