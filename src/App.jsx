import { useState } from "react";
import { movies } from "./data/movies.js";
import "./styles.css";

function App() {
    const [saved, setSaved] = useState([]);
    const [selected, setSelected] = useState(null);
    const [search, setSearch] = useState("");

    const toggleSave = (movie) => {
        if (saved.some((item) => item.id === movie.id)) {
            setSaved(saved.filter((item) => item.id !== movie.id));
        } else {
            setSaved([...saved, movie]);
        }
    };

    const isSaved = (movie) =>
        saved.some((item) => item.id === movie.id);

    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
    );

    const rows = [
        {
            title: "Trending Movies",
            data: filteredMovies.slice(0, 10),
        },
        {
            title: "Popular Movies",
            data: filteredMovies.slice(10, 20),
        },
        {
            title: "New Releases",
            data: filteredMovies.slice(20, 30),
        },
    ];

    const MovieCard = ({ movie }) => (
        <div className="movie-card" key={movie.id}>
            <div className="poster-box">
                <img src={movie.poster} alt={movie.title} />

                <div className="poster-overlay">
                    <button onClick={() => setSelected(movie)}>
                        ▶ Play
                    </button>

                    <button onClick={() => toggleSave(movie)}>
                        {isSaved(movie) ? "✓ My List" : "+ My List"}
                    </button>

                    <button onClick={() => setSelected(movie)}>
                        Details
                    </button>
                </div>
            </div>

            <h3>{movie.title}</h3>
            <p>
                {movie.year} | ⭐ {movie.rating}
            </p>
        </div>
    );

    return (
        <div className="app">
            <header className="navbar">
                <h1>MOVIE TIME</h1>

                <nav>
                    <a href="#home">Home</a>
                    <a href="#trending">Movies</a>
                    <a href="#popular">Popular</a>
                    <a href="#mylist">My List ({saved.length})</a>
                </nav>

                <input
                    type="text"
                    placeholder="Search movies..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </header>

            <section className="hero" id="home">
                <div className="hero-content">
                    <span className="hero-tag">MOVIE TIME ORIGINAL</span>

                    <h1>INTERSTELLAR</h1>

                    <p>
                        A team of explorers travels beyond this galaxy
                        to discover a future for humanity.
                    </p>

                    <button
                        className="hero-btn"
                        onClick={() => setSelected(movies[8])}
                    >
                        ▶ Watch Now
                    </button>

                    <button
                        className="hero-btn secondary"
                        onClick={() => toggleSave(movies[8])}
                    >
                        + My List
                    </button>
                </div>
            </section>

            <main>
                {rows.map((row, index) => (
                    <section
                        className="movie-section"
                        id={index === 0 ? "trending" : index === 1 ? "popular" : "new"}
                        key={row.title}
                    >
                        <h2>{row.title}</h2>

                        <div className="movie-row">
                            {row.data.map((movie) => (
                                <MovieCard movie={movie} key={movie.id} />
                            ))}
                        </div>
                    </section>
                ))}

                <section className="movie-section" id="mylist">
                    <h2>My List</h2>

                    <div className="movie-row">
                        {saved.length > 0 ? (
                            saved.map((movie) => (
                                <MovieCard movie={movie} key={movie.id} />
                            ))
                        ) : (
                            <p className="empty-list">
                                No movies added yet. Click + My List to save movies.
                            </p>
                        )}
                    </div>
                </section>
            </main>

            {selected && (
                <div className="modal-bg" onClick={() => setSelected(null)}>
                    <div
                        className="movie-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="close-btn"
                            onClick={() => setSelected(null)}
                        >
                            ✕
                        </button>

                        <img src={selected.poster} alt={selected.title} />

                        <div className="modal-content">
                            <h2>{selected.title}</h2>

                            <p>
                                {selected.year} | {selected.genre} | ⭐ {selected.rating}
                            </p>

                            <p>{selected.description}</p>

                            <button onClick={() => toggleSave(selected)}>
                                {isSaved(selected) ? "✓ Added to My List" : "+ My List"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;