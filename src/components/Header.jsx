import { useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate()

  const handleHomeClick = () => {
    window.location.href = '/'
  }

  return (
    <>
      <header 
        className="position-relative overflow-hidden mb-4 text-white"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          minHeight: '100px'
        }}
      >
        <div className="container position-relative">
          <div className="d-flex justify-content-between align-items-center py-4">
            <div 
              className="d-flex align-items-center" 
              style={{ cursor: 'pointer' }}
              onClick={handleHomeClick}
            >
              <div 
                className="me-3 d-flex align-items-center justify-content-center rounded-circle text-white"
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                <span style={{ fontSize: '28px' }}>🎬</span>
              </div>
              <div className="text-white">
                <h1 className="h2 mb-0 fw-bold">CinéQuest</h1>
                <p className="mb-0 small d-none d-md-block" style={{ opacity: '0.8' }}>
                  Découvrez le cinéma autrement
                </p>
              </div>
            </div>

            <div className="d-flex align-items-center">
              <div className="d-none d-lg-flex align-items-center text-white me-4">
                <div className="text-center me-4">
                  <div className="small fw-bold">1000+</div>
                  <div className="small" style={{ fontSize: '0.7rem', opacity: '0.7' }}>Films</div>
                </div>
                <div className="text-center">
                  <div className="small fw-bold">★ 4.8</div>
                  <div className="small" style={{ fontSize: '0.7rem', opacity: '0.7' }}>Note App</div>
                </div>
              </div>

              <button 
                className="btn text-white fw-semibold px-3 px-md-4 py-2 rounded-pill d-flex align-items-center shadow-sm header-btn"
                onClick={handleHomeClick}
                style={{ 
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.3)'
                  e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                <span className="me-2">🏠</span>
                <span className="d-none d-sm-inline">Accueil</span>
              </button>
            </div>
          </div>
        </div>

        <div 
          className="position-absolute bottom-0 w-100"
          style={{
            height: '4px',
            background: 'linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.3) 100%)'
          }}
        ></div>
      </header>
    </>
  )
}

export default Header