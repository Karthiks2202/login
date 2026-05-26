import {
  useState,
} from "react";

import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";

import api from "../api/axios";

import { toast } from "react-toastify";

function Home() {
  const [query, setQuery] =
    useState("");

  const [movies, setMovies] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const searchMovies =
    async () => {
      if (!query) return;

      try {
        setLoading(true);

        const res =
          await fetch(
            `https://www.omdbapi.com/?apikey=8b2506ba&s=${query}`
          );

        const data =
          await res.json();

        if (
          data.Response ===
          "False"
        ) {
          toast.error(
            "Movie not found"
          );

          setMovies([]);

          return;
        }

        setMovies(
          data.Search
        );
      } catch {
        toast.error(
          "Error fetching movies"
        );
      } finally {
        setLoading(false);
      }
    };

  const addFavorite =
    async (movie) => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) {
          toast.error(
            "Login first"
          );
          return;
        }

        await api.post(
          `/favorites?token=${token}`,
          {
            movie_id:
              movie.imdbID,
            movie_title:
              movie.Title,
            poster:
              movie.Poster,
          }
        );

        toast.success(
          "Added to favorites"
        );
      } catch {
        toast.error(
          "Already added"
        );
      }
    };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
        }}
      >
        <h2>
          Search Movies
        </h2>

        <input
          value={query}
          onChange={(e) =>
            setQuery(
              e.target.value
            )
          }
          placeholder="Batman"
        />

        <button
          onClick={
            searchMovies
          }
        >
          Search
        </button>

        {loading && (
          <p>
            Loading...
          </p>
        )}

        {movies.map(
          (movie) => (
            <MovieCard
              key={
                movie.imdbID
              }
              movie={movie}
              onFavorite={
                addFavorite
              }
            />
          )
        )}
      </div>
    </>
  );
}

export default Home;