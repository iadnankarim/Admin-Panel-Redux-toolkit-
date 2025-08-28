import React, { useState } from "react";
import styled from "styled-components";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <Wrapper>
      <div className="container">
        {/* Left: Logo */}
        {/* <a href="/" className="logo" aria-label="Thapa Hub Home">
          Thapa Hub */}
        {/* </a> */}

        {/* Center: Desktop Nav */}
        <nav className="nav-desktop" aria-label="Primary">
          <ul className="menu">
            <li><a href="/">Home</a></li>
            <li><a href="/">About</a></li>
            <li><a href="/">Projects</a></li>
            <li><a href="/">Code</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </nav>

        {/* Right: CTA + Hamburger */}
        <div className="right">
          <a href="/" className="btn-cta">Get Started</a>

          <button
            className={`hamburger ${open ? "is-open" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${open ? "show" : ""}`} role="dialog" aria-modal="true">
        <ul className="mobile-menu">
          <li><a href="/" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="/" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="/" onClick={() => setOpen(false)}>Projects</a></li>
          <li><a href="/" onClick={() => setOpen(false)}>Code</a></li>
          <li><a href="/" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.header`
  /* ---- Theme ---- */
  --bg: #0b0b12;
  --panel: #12121b;
  --text: #eaeaf0;
  --muted: #a2a2b3;
  --brand: #7c5cff;
  --brand-2: #5a3bff;

  background: var(--bg);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: saturate(1.2) blur(4px);

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: .9rem 1.2rem;
    display: grid;
    grid-template-columns: 1fr auto auto;
    align-items: center;
    gap: 1rem;
  }

  .logo {
    color: var(--text);
    text-decoration: none;
    font-weight: 800;
    letter-spacing: .5px;
    font-size: 1.25rem;
    display: inline-flex;
    align-items: center;
    gap: .5rem;
  }

  /* Desktop Nav */
  .nav-desktop {
    display: none;
  }
  @media (min-width: 900px) {
    .nav-desktop { display: block; }
  }

  .menu {
    list-style: none;
    display: flex;
    gap: 2rem;
  }
  .menu a {
    color: var(--muted);
    text-decoration: none;
    font-weight: 500;
    position: relative;
    transition: color .25s ease;
  }
  .menu a::after {
    content: "";
    position: absolute;
    left: 0; bottom: -6px;
    width: 0; height: 2px;
    background: linear-gradient(90deg, var(--brand), var(--brand-2));
    transition: width .25s ease;
  }
  .menu a:hover {
    color: var(--text);
  }
  .menu a:hover::after {
    width: 100%;
  }

  /* Right side */
  .right {
    display: flex;
    align-items: center;
    gap: .75rem;
    justify-self: end;
  }

  .btn-cta {
    display: none;
    text-decoration: none;
    background: linear-gradient(90deg, var(--brand), var(--brand-2));
    color: white;
    padding: .55rem 1rem;
    border-radius: 10px;
    font-weight: 600;
    transition: transform .15s ease;
  }
  .btn-cta:active { transform: translateY(1px); }
  @media (min-width: 900px) {
    .btn-cta { display: inline-flex; }
  }

  /* Hamburger */
  .hamburger {
    width: 42px; height: 42px;
    border-radius: 10px;
    background: var(--panel);
    border: 1px solid rgba(255,255,255,0.08);
    display: grid;
    place-items: center;
    cursor: pointer;
  }
  .hamburger span {
    width: 20px; height: 2px;
    background: var(--text);
    display: block;
    transition: transform .25s ease, opacity .25s ease;
  }
  .hamburger span + span { margin-top: 4px; }
  .hamburger.is-open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
  .hamburger.is-open span:nth-child(2) { opacity: 0; }
  .hamburger.is-open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

  /* Mobile Drawer */
  .mobile-drawer {
    position: fixed;
    inset: 64px 0 0 0; /* under header */
    background: rgba(11,11,18,0.98);
    transform: translateY(-8px);
    opacity: 0;
    pointer-events: none;
    transition: opacity .25s ease, transform .25s ease;
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .mobile-drawer.show {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }
  .mobile-menu {
    list-style: none;
    display: grid;
    gap: .25rem;
    padding: 1rem 1.2rem;
  }
  .mobile-menu a {
    display: block;
    padding: .9rem 1rem;
    text-decoration: none;
    color: var(--text);
    border-radius: 10px;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    transition: background .2s ease, transform .1s ease;
  }
  .mobile-menu a:active { transform: scale(.99); }

  /* Hide hamburger on wide screens, show desktop nav + cta */
  @media (min-width: 900px) {
    .hamburger { display: none; }
    .mobile-drawer { display: none; }
  }
`;

export default Navbar;
