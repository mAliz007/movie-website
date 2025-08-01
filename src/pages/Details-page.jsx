import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import VideoPlayer from "../components/VideoPlayer";
import Cast from "../components/Cast";

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [videoKey, setVideoKey] = useState(null);
    const [cast, setCast] = useState([]);
    const navigate = useNavigate();

    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

    const API_OPTIONS = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${API_KEY}`
        }
    }


    useEffect(() => {
        const fetchMovie = async () => {
            try {
                // Fetch movie details
                const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, API_OPTIONS);
                const data = await res.json();
                setMovie(data);

                // Fetch trailer
                const vidRes = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos`, API_OPTIONS);
                const vidData = await vidRes.json();
                const trailer = vidData.results.find(
                    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
                );
                setVideoKey(trailer?.key);

                setLoading(false);
            } catch (err) {
                console.error("Error fetching movie:", err);
                setLoading(false);
            }

            const castRes = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`, API_OPTIONS);
            const creditData = await castRes.json();
            setCast(creditData.cast?.slice(0, 10));


        };


        fetchMovie();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
                <Spinner />
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="flex justify-center items-center min-h-screen text-xl text-red-500">
                Movie not found.
            </div>
        );
    }

    return (
  <>
    {/* Back Button */}
    <button
      onClick={() => navigate(-1)}
      className="fixed top-6 left-6 z-10 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
    >
      ⬅️ Back
    </button>

    {/* Main Container */}
    <div className="max-w-6xl mx-auto px-4 py-8 text-white bg-gray-900 min-h-screen">
      {/* Poster + Info */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <div className="md:w-1/3 w-full flex justify-center">
          <img
            className="rounded-lg shadow-lg max-h-[450px] object-cover"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </div>

        {/* Details & Trailer */}
        <div className="md:w-2/3 w-full flex flex-col gap-4">
          {/* Trailer */}
          {videoKey && (
            <div className="aspect-video w-full mb-4">
              <VideoPlayer videoKey={videoKey} />
            </div>
          )}

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold">{movie.title}</h2>

          {/* Overview */}
          <p className="text-gray-300">{movie.overview}</p>

          {/* Details */}
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-400">
            <p>
              <span className="font-semibold text-white">Release Date:</span> {movie.release_date}
            </p>
            <p>
              <span className="font-semibold text-white">Rating:</span> {movie.vote_average}
            </p>
            <p>
              <span className="font-semibold text-white">Language:</span> {movie.original_language}
            </p>
            <p>
              <span className="font-semibold text-white">Runtime:</span> {movie.runtime} min
            </p>
            <p>
              <span className="font-semibold text-white">Status:</span> {movie.status}
            </p>
          </div>
        </div>
      </div>

       <Cast cast={cast}/>
    </div>
  </>
);
}
export default MovieDetails;
