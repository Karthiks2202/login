function MovieCard({
  movie,
  onFavorite,
}) {
  return (
    <div
      style={{
        border:
          "1px solid #ddd",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>
        {movie.Title ||
          movie.movie_title}
      </h3>

      <p>
        {movie.Year}
      </p>

      {movie.Poster &&
        movie.Poster !==
          "N/A" && (
          <img
            src={movie.Poster}
            alt={
              movie.Title
            }
            width="120"
          />
        )}

      {onFavorite && (
        <button
          onClick={() =>
            onFavorite(
              movie
            )
          }
        >
          Add Favorite
        </button>
      )}
    </div>
  );
}

export default MovieCard;