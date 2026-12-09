import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

export default function Navbar({ title = 'Set title here', theme, themes, changeTheme }) {
  const [open, setOpen] = useState(false);

  const handleSelect = (key) => {
    changeTheme(key);   // tell App to change the theme
    setOpen(false);     // close the menu
  };

  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: theme.navBg }}>
      <div className="container-fluid">
        {/* <Link className="navbar-brand" to="/" style={{ color: theme.navText }}>{title}</Link> */}
        <a className="navbar-brand" href="#home" style={{ color: theme.navText }}>{title}</a>

        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            {/* <Link className="nav-link" to="/" style={{ color: theme.navText }}>Home</Link> */}
            <a className="nav-link" href="#home" style={{ color: theme.navText }}>Home</a>
          </li>
          <li className="nav-item">
            {/* <Link className="nav-link" to="/about" style={{ color: theme.navText }}>About Us</Link> */}
            <a className="nav-link" href="#about" style={{ color: theme.navText }}>About Us</a>
          </li>
        </ul>

        {/* Colour palette dropdown */}
        <div className="palette-dropdown">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setOpen(!open)}
          >
            Colour Palette ▾
          </button>

          {open && (
            <div className="palette-menu">
              {Object.keys(themes).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="palette-item"
                  onClick={() => handleSelect(key)}
                >
                  {themes[key].name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}