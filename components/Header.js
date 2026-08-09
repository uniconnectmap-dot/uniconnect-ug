import React from "react";

const Header = ({ username, onLogout }) => (
  <header className="header">
    <div className="brand">
      <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 3.8 L14.4 12 L12 20.2 L9.6 12 Z" fill="currentColor" />
        <circle cx="12" cy="12" r="1.6" fill="#fff" />
      </svg>
      <span className="brand-name">Uniconnect</span>
      <span className="brand-sub">US Atlas · UG</span>
    </div>

    {username && <span className="header-user">Signed in as {username}</span>}

    <button className="btn btn-ghost btn-sm" onClick={onLogout}>
      Sign out
    </button>
  </header>
);

export default Header;
