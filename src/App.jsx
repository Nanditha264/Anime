import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AnimeCard from "./components/AnimeCard";
import "./App.css";

function App() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Jikan API (Free Anime Data)
    fetch("https://api.jikan.moe/v4/anime")
      .then((res) => res.json())
      .then((data) => {
        setAnimeList(data.data);
        setLoading(false);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  return (
    <div className="app">
      <Header />

      <div className="content">
        {loading ? (
          <p className="loading">Loading anime...</p>
        ) : (
          <div className="anime-grid">
            {animeList.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;
