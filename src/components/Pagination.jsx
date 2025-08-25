function Pagination({ currentPage, totalPages, onPageChange }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const maxPagesToShow = isMobile ? 3 : 5
  
  if (!currentPage || !totalPages || totalPages <= 1) return null
  
  let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2))
  let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1)
  
  if (endPage - startPage + 1 < maxPagesToShow) {
    startPage = Math.max(1, endPage - maxPagesToShow + 1)
  }

  const pages = []
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  const handlePageClick = (page) => {
    if (onPageChange && page >= 1 && page <= totalPages) {
      onPageChange(page)
    }
  }

  return (
    <div className="d-flex flex-column align-items-center my-5">
      <div className="mb-3 text-center">
        <small className="text-muted d-flex align-items-center justify-content-center">
          <span className="me-2">📄</span>
          Page <strong className="mx-1">{currentPage}</strong> sur <strong className="mx-1">{totalPages}</strong>
        </small>
      </div>

      <nav aria-label="Navigation pagination">
        <div className="d-flex align-items-center gap-2 flex-wrap justify-content-center">

          <button 
            className={`btn rounded-pill d-flex align-items-center px-3 py-2 shadow-sm ${
              currentPage === 1 
                ? 'btn-light text-muted' 
                : 'btn-outline-primary'
            }`}
            onClick={() => handlePageClick(currentPage - 1)}
            disabled={currentPage === 1}
            style={{
              border: currentPage === 1 ? '2px solid #e9ecef' : '2px solid #667eea',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (currentPage !== 1) {
                e.target.style.backgroundColor = '#667eea'
                e.target.style.color = 'white'
                e.target.style.transform = 'translateY(-2px)'
              }
            }}
            onMouseLeave={(e) => {
              if (currentPage !== 1) {
                e.target.style.backgroundColor = 'transparent'
                e.target.style.color = '#667eea'
                e.target.style.transform = 'translateY(0)'
              }
            }}
          >
            <span className="me-1">‹</span>
            <span className="d-none d-sm-inline">Précédent</span>
          </button>

          {startPage > 1 && (
            <>
              <button 
                className="btn btn-outline-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                onClick={() => handlePageClick(1)}
                style={{
                  width: '45px',
                  height: '45px',
                  border: '2px solid #667eea',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#667eea'
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = '#667eea'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                1
              </button>
              
              {startPage > 2 && (
                <div className="d-none d-sm-flex align-items-center px-2 text-muted">
                  <span style={{ fontSize: '1.2rem' }}>⋯</span>
                </div>
              )}
            </>
          )}

          {pages.map(page => (
            <button 
              key={page}
              className={`btn rounded-circle d-flex align-items-center justify-content-center shadow-sm ${
                currentPage === page 
                  ? 'text-white' 
                  : 'btn-outline-primary'
              }`}
              onClick={() => handlePageClick(page)}
              style={{
                width: '45px',
                height: '45px',
                backgroundColor: currentPage === page 
                  ? '#667eea' 
                  : 'transparent',
                border: '2px solid #667eea',
                fontWeight: currentPage === page ? 'bold' : 'normal',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (currentPage !== page) {
                  e.target.style.backgroundColor = '#667eea'
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-2px)'
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== page) {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = '#667eea'
                  e.target.style.transform = 'translateY(0)'
                }
              }}
            >
              {page}
            </button>
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && (
                <div className="d-none d-sm-flex align-items-center px-2 text-muted">
                  <span style={{ fontSize: '1.2rem' }}>⋯</span>
                </div>
              )}
              
              <button 
                className="btn btn-outline-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                onClick={() => handlePageClick(totalPages)}
                style={{
                  width: '45px',
                  height: '45px',
                  border: '2px solid #667eea',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#667eea'
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = '#667eea'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                {totalPages}
              </button>
            </>
          )}

          <button 
            className={`btn rounded-pill d-flex align-items-center px-3 py-2 shadow-sm ${
              currentPage === totalPages 
                ? 'btn-light text-muted' 
                : 'btn-outline-primary'
            }`}
            onClick={() => handlePageClick(currentPage + 1)}
            disabled={currentPage === totalPages}
            style={{
              border: currentPage === totalPages ? '2px solid #e9ecef' : '2px solid #667eea',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (currentPage !== totalPages) {
                e.target.style.backgroundColor = '#667eea'
                e.target.style.color = 'white'
                e.target.style.transform = 'translateY(-2px)'
              }
            }}
            onMouseLeave={(e) => {
              if (currentPage !== totalPages) {
                e.target.style.backgroundColor = 'transparent'
                e.target.style.color = '#667eea'
                e.target.style.transform = 'translateY(0)'
              }
            }}
          >
            <span className="d-none d-sm-inline">Suivant</span>
            <span className="ms-1">›</span>
          </button>
        </div>
      </nav>

      {totalPages > 10 && (
        <div className="mt-3 d-flex align-items-center gap-2">
          <small className="text-muted">Aller à la page :</small>
          <input 
            type="number" 
            min="1" 
            max={totalPages}
            className="form-control form-control-sm text-center"
            style={{ width: '80px' }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const page = parseInt(e.target.value)
                if (page >= 1 && page <= totalPages) {
                  handlePageClick(page)
                  e.target.value = ''
                }
              }
            }}
            placeholder={currentPage}
          />
        </div>
      )}
    </div>
  )
}

export default Pagination