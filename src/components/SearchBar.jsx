import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleClear = () => {
    setQuery('')
  }

  return (
    <div className="mb-4">
      <label className="form-label fw-semibold text-dark mb-2 d-flex align-items-center">
        <span className="me-2">🔍</span>
        Rechercher un film
      </label>
      <form onSubmit={handleSubmit}>
        <div className="position-relative">
          <input
            type="text"
            className="form-control form-control-lg rounded-pill ps-4 pe-5 shadow-sm border-0"
            placeholder="Ex: Avengers, Spider-Man, The Matrix..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              backgroundColor: '#f8f9ff',
              border: '2px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.backgroundColor = '#ffffff'
              e.target.style.borderColor = '#667eea'
              e.target.style.boxShadow = '0 0 0 0.2rem rgba(102, 126, 234, 0.25)'
            }}
            onBlur={(e) => {
              if (!query) {
                e.target.style.backgroundColor = '#f8f9ff'
                e.target.style.borderColor = 'transparent'
                e.target.style.boxShadow = '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)'
              }
            }}
          />

          <div className="position-absolute top-50 end-0 translate-middle-y me-2 d-flex gap-1">
            {query && (
              <button
                type="button"
                className="btn btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center"
                onClick={handleClear}
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: 'rgba(108, 117, 125, 0.1)',
                  border: 'none',
                  color: '#6c757d'
                }}
                title="Effacer"
              >
                <span style={{ fontSize: '14px' }}>✕</span>
              </button>
            )}
            
            <button 
              type="submit"
              className="btn btn-primary btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center shadow-sm"
              disabled={!query.trim()}
              style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none'
              }}
              title="Rechercher"
            >
              <span className="text-white">🔍</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default SearchBar