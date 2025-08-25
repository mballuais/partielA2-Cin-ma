import { useState, useEffect } from 'react'
import { getGenres } from '../services/tmdbApi'

function getGenreEmoji(genreName) {
  const emojiMap = {
    'Action': '💥',
    'Aventure': '🗺️',
    'Animation': '🎨',
    'Comédie': '😂',
    'Crime': '🕵️',
    'Documentaire': '📹',
    'Drame': '🎭',
    'Familial': '👨‍👩‍👧‍👦',
    'Fantastique': '🧙‍♂️',
    'Histoire': '📜',
    'Horreur': '👻',
    'Musique': '🎵',
    'Mystère': '🔍',
    'Romance': '💕',
    'Science-Fiction': '🚀',
    'Téléfilm': '📺',
    'Thriller': '😱',
    'Guerre': '⚔️',
    'Western': '🤠'
  }
  return emojiMap[genreName] || '🎬'
}

function GenreFilter({ onGenreSelect, selectedGenre }) {
  const [genres, setGenres] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const genreList = await getGenres()
        setGenres(genreList)
      } catch (error) {
        console.error('Erreur chargement genres:', error)
      }
    }
    loadGenres()
  }, [])

  const handleGenreSelect = (genreId) => {
    onGenreSelect(genreId)
    setIsOpen(false)
  }

  const selectedGenreName = selectedGenre 
    ? genres.find(g => g.id === parseInt(selectedGenre))?.name || 'Genre sélectionné'
    : 'Tous les genres'

  return (
    <div className="mb-4">
      <label className="form-label fw-semibold text-dark mb-2 d-flex align-items-center">
        <span className="me-2">🎭</span>
        Filtrer par genre
      </label>
      
      <div className="dropdown">
        <button
          className="btn btn-lg w-100 d-flex justify-content-between align-items-center rounded-pill shadow-sm border-0"
          style={{
            backgroundColor: selectedGenre ? '#e3f2fd' : '#f8f9ff',
            color: selectedGenre ? '#1565c0' : '#495057',
            border: selectedGenre ? '2px solid #2196f3' : '2px solid transparent',
            transition: 'all 0.3s ease'
          }}
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={(e) => {
            if (!selectedGenre) {
              e.target.style.backgroundColor = '#ffffff'
              e.target.style.borderColor = '#667eea'
            }
          }}
          onMouseLeave={(e) => {
            if (!selectedGenre) {
              e.target.style.backgroundColor = '#f8f9ff'
              e.target.style.borderColor = 'transparent'
            }
          }}
        >
          <span className="fw-semibold">{selectedGenreName}</span>
          <span 
            className="ms-2"
            style={{ 
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease'
            }}
          >
            ▼
          </span>
        </button>
        
        {isOpen && (
          <div 
            className="dropdown-menu show w-100 mt-2 border-0 shadow-lg rounded-3 p-2"
            style={{ 
              maxHeight: '300px', 
              overflowY: 'auto',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)'
            }}
          >
            <button
              className={`dropdown-item rounded-pill mb-1 fw-semibold ${!selectedGenre ? 'active' : ''}`}
              onClick={() => handleGenreSelect(null)}
              style={{
                backgroundColor: !selectedGenre ? '#667eea' : 'transparent',
                color: !selectedGenre ? 'white' : '#495057',
                border: 'none',
                padding: '8px 16px'
              }}
            >
              <span className="me-2">🌟</span>
              Tous les genres
            </button>
            
            <hr className="my-2" />

            {genres.map(genre => (
              <button
                key={genre.id}
                className={`dropdown-item rounded-pill mb-1 ${selectedGenre === genre.id.toString() ? 'active' : ''}`}
                onClick={() => handleGenreSelect(genre.id)}
                style={{
                  backgroundColor: selectedGenre === genre.id.toString() ? '#667eea' : 'transparent',
                  color: selectedGenre === genre.id.toString() ? 'white' : '#495057',
                  border: 'none',
                  padding: '8px 16px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (selectedGenre !== genre.id.toString()) {
                    e.target.style.backgroundColor = 'rgba(102, 126, 234, 0.1)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedGenre !== genre.id.toString()) {
                    e.target.style.backgroundColor = 'transparent'
                  }
                }}
              >
                {getGenreEmoji(genre.name)} {genre.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default GenreFilter