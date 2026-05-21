import { useEffect, useState } from "react";
import { API_URL, IMAGE_PATH } from "../constants";
import type { IMovie } from "../types/movie";
import { Star } from "lucide-react";

const MovieList = ({ searchTerm }: { searchTerm: string }) => {
  const [movies, setMovies] = useState<IMovie[]>([]);

  const fetchMovies = async (query = "") => {
    try {
      const response = await fetch(
        query
          ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}`
          : `${API_URL}/discover/movie`,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
          },
        },
      );

      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies(searchTerm);
    }, searchTerm ? 500 : 0);

    return () => {
      clearInterval(timer);
    };
  }, [searchTerm]);

  if (movies.length === 0) {
    return (
      <div className="flex items-center justify-center flex-col mt-8">
        <span className="text-5xl">🎥</span>
        <h2 className="mt-4 text-xl font-semibold text-concrete">
          No movies found
        </h2>
        <p className="mt-1 text-sm text-waterloo">
          No result for 
          <span className="text-buttercup"> {searchTerm} </span>. Try a different
          search.
        </p>
      </div>
    );
  }
  return (
    <div className="max-w-7xl m-auto px-6 mt-4">
      <div className="flex justify-between mb-6 items-center ">
        <h1 className="text-2xl font-bold text-concrete">Popular Movies</h1>
        <p className="text-sm text-waterloo">{movies.length} movies</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="rounded-lg overflow-hidden bg-woodsmoke"
          >
            <div className="overflow-hidden">
              <img
                className="hover:scale-110 duration-500 w-full transition-transform"
                src={
                  movie.poster_path
                    ? `${IMAGE_PATH}${movie.poster_path}`
                    : "placeholder-image.svg"
                }
              />
            </div>
            <div className="p-4">
              <div className="flex gap-2 mb-2">
                <Star className="h-3.5 w-3.5 text-buttercup fill-buttercup" />
                <span className="text-buttercup text-xs font-semibold">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
              <h3 className="text-sm font-semibold leading-tight line-clamp-1 text-concrete">
                {movie.title}
              </h3>
              <span className="mt-0.5 text-xs text-waterloo">
                {movie.release_date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
