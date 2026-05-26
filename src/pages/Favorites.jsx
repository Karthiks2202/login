import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/Navbar";

import api from "../api/axios";

import { toast } from "react-toastify";

function Favorites() {
  const [movies, setMovies] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const loadFavorites =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const res =
          await api.get(
            `/favorites?token=${token}`
          );

        setMovies(
          res.data
        );
      } catch {
        toast.error(
          "Failed to load favorites"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadFavorites();
  }, []);

  const removeMovie =
    async (
      movieId
    ) => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        await api.delete(
          `/favorites/${movieId}?token=${token}`
        );

        toast.success(
          "Removed"
        );

        loadFavorites();
      } catch {
        toast.error(
          "Delete failed"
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
          My Favorites
        </h2>

        {loading && (
          <p>
            Loading...
          </p>
        )}

        {!loading &&
          movies.length ===
            0 && (
            <h3>
              No favorites
              found
            </h3>
          )}

        {movies.map(
          (movie) => (
            <div
              key={
                movie.id
              }
              style={{
                border:
                  "1px solid #ddd",
                marginBottom:
                  "10px",
                padding:
                  "10px",
              }}
            >
              <h3>
                {
                  movie.movie_title
                }
              </h3>

              <button
                onClick={() =>
                  removeMovie(
                    movie.movie_id
                  )
                }
              >
                Remove
              </button>
            </div>
          )
        )}
      </div>
    </>
  );
}

export default Favorites;