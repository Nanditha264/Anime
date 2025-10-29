import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>🎥 AnimeVerse</h1>
      <nav>
        <a href="/">Home</a>
        <a href="#popular">Popular</a>
        <a href="#new">New Releases</a>
      </nav>
    </header>
  );
}

export default Header;
