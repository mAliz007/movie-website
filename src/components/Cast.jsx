
const Cast = ({cast}) => {
  return (
    <>
      {cast.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-semibold mb-4">Top Cast</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {cast.map((actor) => (
              <div key={actor.id} className="bg-gray-800 rounded-lg shadow-md p-4 text-center">
                <img
                  src={
                    actor.profile_path
                      ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                      : '/No-Profile.png'
                  }
                  alt={actor.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover"
                />
                <h4 className="text-md font-bold mt-3">{actor.name}</h4>
                <p className="text-sm text-gray-400">{actor.character}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      </>
  )

}

export default Cast