import noPosterImage from '../assets/no-poster.svg'

function MovieCard({ movie, onClick }) {
  if (!movie) return null

  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : noPosterImage

  return (
    <div className="col-12 col-md-6 mb-4">
      <div 
        className="card h-100 movie-card"
        style={{ cursor: 'pointer' }}
        onClick={() => onClick && onClick(movie)}
      >
        <div className="row g-0">
          <div className="col-4 col-md-3">
            <img 
              src={imageUrl} 
              className="img-fluid rounded-start h-100" 
              alt={movie.title || 'Film'}
              style={{ 
                objectFit: 'cover',
                minHeight: '200px'
              }}
              onError={(e) => {
                if (e.target.src !== noPosterImage) {
                  e.target.src = noPosterImage
                }
              }}
            />
          </div>
          
          <div className="col-8 col-md-9">
            <div className="card-body d-flex flex-column h-100 p-3">
              <h5 className="card-title mb-2" style={{ fontSize: '1.1rem' }}>
                {movie.title || 'Titre non disponible'}
              </h5>
              
              <div className="mb-2">
                <span className="badge bg-primary me-2">
                  ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                </span>
                <span className="badge bg-secondary">
                  📅 {movie.release_date ? new Date(movie.release_date).getFullYear() : 'Année inconnue'}
                </span>
              </div>
              
              <p className="card-text flex-grow-1 text-muted small">
                {movie.overview 
                  ? movie.overview.substring(0, 150) + (movie.overview.length > 150 ? '...' : '')
                  : 'Aucune description disponible'
                }
              </p>
              
              <div className="mt-auto">
                <small className="text-muted">
                  👥 {movie.vote_count || 0} votes
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieCard