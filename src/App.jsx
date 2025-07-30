
import { useEffect, useState } from 'react'
import './App.css'
import Search from './components/Search'
import Spinner from './components/Spinner';
import Card from './components/card';

const BASE_API_KEY = "https://api.themoviedb.org/3"

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}
function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);



  const fetchMovies = async () => {
    setIsLoading(true)
    setErrorMessage('')
    try {
      const endPoint = `${BASE_API_KEY}/discover/movie?sort_by=popularity.desc`

      const response = await fetch(endPoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error('Failed to Fetch Movies');

      }

      const data = await response.json()

      if (!data.results || data.results.length === 0) {
        setErrorMessage('No movies found');
        setMovieList([]);
        return;
      }

      setMovieList(data.results || [])
    } catch (error) {
      console.error(`Error fetching movies: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    
    fetchMovies();
  }, []);
  return (
    <main className="relative min-h-screen bg-primary">
      <div className='pattern'></div>

      <div className='wrapper'>
        <header>
          <img src="./hero-img.svg"></img>
          <h1>
            Find <span className='text-gradient'>Movies</span>You'll Enjoy for Free
          </h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <section className='all-movies'>
          <h2 className='mt-[40px]'>All Movies</h2>

          {isLoading ? (
            <Spinner/>
          ) : errorMessage ? (
            <p className='text-red-500'>{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                 <Card key={movie.id} movie={movie}/>
              ))}
            </ul>
          )}
        </section>
      </div>

    </main>
  )
}

export default App
