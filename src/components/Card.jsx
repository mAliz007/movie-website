
function Card({ movie }) {
  const { title,vote_average, poster_path, release_date, original_language } = movie;

  return (
   <div className="movie-card">
       <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}`:'/no-movie.svg' }></img>
   </div>
  );
}

export default Card;
