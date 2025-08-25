function MoviesStatus({ searchQuery, selectedGenre, genres, currentPage, totalResults, totalPages }) {
  let statusText = ''
  
  if (searchQuery) {
    statusText = `Résultats pour "${searchQuery}"`
  } else if (selectedGenre) {
    const genre = genres.find(g => g.id === parseInt(selectedGenre))
    statusText = `Films du genre "${genre?.name || 'Genre sélectionné'}"`
  } else {
    statusText = 'Films populaires'
  }

  const startItem = (currentPage - 1) * 10 + 1
  const endItem = Math.min(currentPage * 10, totalResults)

  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <div>
        <h5 className="mb-1">{statusText}</h5>
        <small className="text-muted">
          Affichage de {startItem} à {endItem} sur {totalResults} résultats 
          (Page {currentPage} sur {totalPages})
        </small>
      </div>
    </div>
  )
}

export default MoviesStatus