import React from 'react';

export default function Sidebar({ open, toggle }) {
  return (
    <aside className={`sidebar ${open ? 'open' : 'closed'}`} aria-hidden={!open}>
      <div className="hamburger-top">
        <button className="hamburger" onClick={toggle} aria-label={open ? 'Close menu' : 'Open menu'}>
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>
      </div>

      <nav className="nav">
        <button className="nav-item">Home</button>
        <button className="nav-item">About</button>
        <button className="nav-item">Contact</button>
      </nav>
    </aside>
  );
}
