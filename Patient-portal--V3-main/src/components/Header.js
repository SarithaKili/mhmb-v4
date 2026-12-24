import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = ({ title }) => {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="header">
      {/* Page Title */}
      <h2 className="header-title">{title}</h2>

      {/* Search Button & Input Field */}
      <div className="search-container">
        {searchOpen && (
          <input
            type="text"
            className="search-input"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        )}
        <button className="search-button" onClick={() => setSearchOpen(!searchOpen)}>
          <img src="/assets/search.png" alt="Search" className="search-icon" />
        </button>
      </div>
    </header>
  );
};

export default Header;
