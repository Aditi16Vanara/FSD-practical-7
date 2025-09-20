import React, { useState } from 'react';
import Sidebar from './Sidebar';

export default function App() {
  const [open, setOpen] = useState(true); // sidebar visible initially
  const toggle = () => setOpen(o => !o);

  return (
    <div className="wrapper">
      <Sidebar open={open} toggle={toggle} />

      <div className="main">
        {/* floating hamburger shown only when sidebar is closed */}
        {!open && (
          <button
            className="hamburger-floating"
            onClick={toggle}
            aria-label="Open menu"
            title="Open menu"
          >
            <span className="ham-line" />
            <span className="ham-line" />
            <span className="ham-line" />
          </button>
        )}

        <div className="content-card" role="main">
          <h1>Welcome to My Website</h1>
          <p className="lead">This is the main content of the webpage.</p>
        </div>
      </div>
    </div>
  );
}
