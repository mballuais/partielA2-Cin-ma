import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { getMovieDetails, getMovieReviews } from '../services/tmdbApi'
import noPosterImage from '../assets/no-poster.svg'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [movie, setMovie] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const returnUrl = searchParams.get('return') || '/'

  useEffect(() => {
    const loadMovieData = async () => {
      setLoading(true)
      setError(null)
      
      const [movieData, reviewsData] = await Promise.all([
        getMovieDetails(id),
        getMovieReviews(id)
      ])
      
      if (!movieData) {
        setError('Film introuvable ou ID invalide')
        setMovie(null)
        setReviews([])
      } else {
        setMovie(movieData)
        setReviews(reviewsData.results || [])
      }
      
      setLoading(false)
    }

    if (id && !isNaN(id)) {
      loadMovieData()
    } else {
      setError('ID de film invalide')
      setLoading(false)
    }
  }, [id])

  const handleGoBack = () => {
    navigate(returnUrl)
  }

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
        <button className="btn btn-primary" onClick={handleGoBack}>
          Retour
        </button>
      </div>
    )
  }

  if (!movie) return null

  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : noPosterImage

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  return (
    <div className="min-vh-100">
      {backdropUrl && (
        <div 
          className="position-relative"
          style={{
            height: window.innerWidth < 768 ? '250px' : '400px',
            backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${backdropUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="position-absolute top-0 start-0 p-2 p-md-3">
            <button 
              className="btn btn-light btn-sm"
              onClick={handleGoBack}
            >
              <span className="d-none d-sm-inline">← Retour</span>
              <span className="d-sm-none">←</span>
            </button>
          </div>
        </div>
      )}

      <div className="container py-3 py-md-4">
        <div className="row">
          <div className="col-12 col-md-4 mb-3 mb-md-0">
            <div className="text-center text-md-start">
              <img 
                src={imageUrl}
                alt={movie.title || 'Film'}
                className="img-fluid rounded shadow"
                style={{ 
                  maxHeight: window.innerWidth < 768 ? '400px' : '600px',
                  maxWidth: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  if (e.target.src !== noPosterImage) {
                    e.target.src = noPosterImage
                  }
                }}
              />
            </div>
          </div>
          
          <div className="col-12 col-md-8">
            <div className="ps-md-4">
              <h1 className="h2 h1-md mb-2">{movie.title || 'Titre non disponible'}</h1>
              
              {movie.tagline && (
                <p className="lead text-muted fst-italic mb-3 d-none d-md-block">
                  "{movie.tagline}"
                </p>
              )}
              
              <div className="mb-3 d-flex flex-wrap gap-2">
                <span className="badge bg-primary">
                  ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}/10
                </span>
                <span className="badge bg-secondary">
                  📅 {movie.release_date ? new Date(movie.release_date).getFullYear() : 'Année inconnue'}
                </span>
                <span className="badge bg-info">
                  ⏱️ {movie.runtime || 'N/A'} min
                </span>
              </div>
              
              <div className="mb-3">
                <strong>Genres :</strong>
                <div className="mt-1">
                  {movie.genres && movie.genres.length > 0 ? (
                    movie.genres.map(genre => (
                      <span key={genre.id} className="badge bg-outline-dark me-1 mb-1">
                        {genre.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">Aucun genre disponible</span>
                  )}
                </div>
              </div>
              
              <h3 className="h4">Synopsis</h3>
              <p className="mb-4">
                {movie.overview || 'Aucun synopsis disponible'}
              </p>
              
              {movie.credits?.cast?.length > 0 && (
                <div className="mb-4">
                  <h4 className="h5">Acteurs principaux</h4>
                  <div className="row">
                    {movie.credits.cast.slice(0, window.innerWidth < 768 ? 4 : 6).map(actor => (
                      <div key={actor.id} className="col-6 col-md-4 mb-2">
                        <small>
                          <strong>{actor.name || 'Acteur inconnu'}</strong><br />
                          <span className="text-muted">{actor.character || 'Rôle non spécifié'}</span>
                        </small>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="row mt-4 mt-md-5">
          <div className="col-12">
            <h3 className="h4 mb-3 mb-md-4">Avis des spectateurs</h3>
            
            {reviews.length > 0 ? (
              reviews.slice(0, window.innerWidth < 768 ? 2 : 3).map(review => (
                <div key={review.id} className="card mb-3">
                  <div className="card-body p-3">
                    <div className="d-flex justify-content-between align-items-start mb-2 flex-wrap">
                      <h6 className="card-title mb-1">
                        {review.author || 'Anonyme'}
                      </h6>
                      {review.author_details?.rating && (
                        <span className="badge bg-warning">
                          ⭐ {review.author_details.rating}/10
                        </span>
                      )}
                    </div>
                    <p className="card-text small">
                      {review.content && review.content.length > (window.innerWidth < 768 ? 200 : 300)
                        ? review.content.substring(0, window.innerWidth < 768 ? 200 : 300) + '...'
                        : review.content || 'Avis non disponible'
                      }
                    </p>
                    <small className="text-muted">
                      {review.created_at 
                        ? new Date(review.created_at).toLocaleDateString('fr-FR')
                        : 'Date non disponible'
                      }
                    </small>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <div className="text-muted">
                  <div className="h1 mb-3">💭</div>
                  <h5 className="mb-2">Aucun avis disponible</h5>
                  <p className="mb-0">Ce film n'a pas encore reçu d'avis de spectateurs.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails