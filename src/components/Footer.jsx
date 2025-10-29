import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} AnimeVerse — Powered by Jikan API</p>
    </footer>
  );
}

export default Footer;
