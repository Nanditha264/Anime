import React from "react";
import "./AnimeCard.css";

function AnimeCard({ anime }) {
  return (
    <div className="anime-card">
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="anime-img"
      />
      <div className="anime-info">
        <h3>{anime.title}</h3>
        <p>Episodes: {anime.episodes || "N/A"}</p>

        {anime.trailer && anime.trailer.embed_url ? (
          <iframe
            width="100%"
            height="180"
            src={anime.trailer.embed_url}
            title={anime.title}
            allowFullScreen
          ></iframe>
        ) : (
          <p className="no-video">No video available</p>
        )}

        <a
          href={anime.url}
          target="_blank"
          rel="noreferrer"
          className="view-btn"
        >
          View Details
        </a>
      </div>
    </div>
  );
}

export default AnimeCard;
