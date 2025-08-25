import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import GenreFilter from '../components/GenreFilter'
import MoviesStatus from '../components/MoviesStatus'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import { searchMovies, getPopularMovies, getMoviesByGenre, getGenres } from '../services/tmdbApi'

function Home() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [genres, setGenres] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalResults, setTotalResults] = useState(0)

  useEffect(() => {
    const page = parseInt(searchParams.get('page')) || 1
    const query = searchParams.get('search') || ''
    const genre = searchParams.get('genre') || null

    setCurrentPage(page)
    setSearchQuery(query)
    setSelectedGenre(genre)

    const loadGenres = async () => {
      try {
        const genreList = await getGenres()
        setGenres(genreList)
      } catch (error) {
        console.error('Erreur chargement genres:', error)
      }
    }

    loadGenres().then(() => {
      if (query) {
        handleSearch(query, page, false)
      } else if (genre) {
        handleGenreSelect(genre, page, false)
      } else {
        loadPopularMovies(page, false)
      }
    })
  }, [])

  const updateURL = (params) => {
    const newSearchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newSearchParams.set(key, value.toString())
      }
    })
    setSearchParams(newSearchParams)
  }

  const loadPopularMovies = async (page = 1, updateUrl = true) => {
    setLoading(true)
    setError(null)
    setSearchQuery('')
    setSelectedGenre(null)
    setCurrentPage(page)
    
    if (updateUrl) {
      updateURL({ page: page > 1 ? page : null })
    }
    
    try {
      const data = await getPopularMovies(page)
      const limitedMovies = data.results.slice(0, 10)
      setMovies(limitedMovies)
      const newTotalPages = Math.min(Math.ceil(data.total_results / 10), 500)
      setTotalPages(newTotalPages)
      setTotalResults(data.total_results)
    } catch (err) {
      setError('Erreur lors du chargement des films populaires')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query, page = 1, updateUrl = true) => {
    setLoading(true)
    setError(null)
    setSearchQuery(query)
    setSelectedGenre(null)
    setCurrentPage(page)
    
    if (updateUrl) {
      updateURL({ search: query, page: page > 1 ? page : null })
    }
    
    try {
      const data = await searchMovies(query, page)
      const limitedMovies = data.results.slice(0, 10)
      setMovies(limitedMovies)
      const newTotalPages = Math.min(Math.ceil(data.total_results / 10), 500)
      setTotalPages(newTotalPages)
      setTotalResults(data.total_results)
    } catch (err) {
      setError('Erreur lors de la recherche')
    } finally {
      setLoading(false)
    }
  }

  const handleGenreSelect = async (genreId, page = 1, updateUrl = true) => {
    if (!genreId) {
      loadPopularMovies(page, updateUrl)
      return
    }

    setLoading(true)
    setError(null)
    setSearchQuery('')
    setSelectedGenre(genreId)
    setCurrentPage(page)
    
    if (updateUrl) {
      updateURL({ genre: genreId, page: page > 1 ? page : null })
    }
    
    try {
      const data = await getMoviesByGenre(genreId, page)
      const limitedMovies = data.results.slice(0, 10)
      setMovies(limitedMovies)
      const newTotalPages = Math.min(Math.ceil(data.total_results / 10), 500)
      setTotalPages(newTotalPages)
      setTotalResults(data.total_results)
    } catch (err) {
      setError('Erreur lors du chargement des films par genre')
    } finally {
      setLoading(false)
    }
  }

  const handlePageChange = (newPage) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    
    if (searchQuery) {
      handleSearch(searchQuery, newPage)
    } else if (selectedGenre) {
      handleGenreSelect(selectedGenre, newPage)
    } else {
      loadPopularMovies(newPage)
    }
  }

  const handleMovieClick = (movie) => {
    const currentParams = new URLSearchParams()
    if (searchQuery) currentParams.set('search', searchQuery)
    if (selectedGenre) currentParams.set('genre', selectedGenre)
    if (currentPage > 1) currentParams.set('page', currentPage.toString())
    
    const returnUrl = currentParams.toString() ? `/?${currentParams.toString()}` : '/'
    navigate(`/movie/${movie.id}?return=${encodeURIComponent(returnUrl)}`)
  }

  return (
    <>
      <div className="row">
        <div className="col-md-8">
          <SearchBar onSearch={(query) => handleSearch(query, 1)} />
        </div>
        <div className="col-md-4">
          <GenreFilter 
            onGenreSelect={(genreId) => handleGenreSelect(genreId, 1)}
            selectedGenre={selectedGenre}
          />
        </div>
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {!loading && movies.length > 0 && (
        <MoviesStatus 
          searchQuery={searchQuery}
          selectedGenre={selectedGenre}
          genres={genres}
          currentPage={currentPage}
          totalResults={totalResults}
          totalPages={totalPages}
        />
      )}
      
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
        </div>
      )}
      
      <div className="row">
        {movies.map(movie => (
          <MovieCard 
            key={movie.id}
            movie={movie}
            onClick={handleMovieClick}
          />
        ))}
      </div>
      
      {!loading && movies.length > 0 && (
        <div className="my-4">
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
      
      {movies.length === 0 && !loading && (
        <div className="text-center text-muted my-5">
          <h5>Aucun film trouvé</h5>
          <button 
            className="btn btn-primary mt-2"
            onClick={() => loadPopularMovies(1)}
          >
            Voir les films populaires
          </button>
        </div>
      )}
    </>
  )
}

export default Home