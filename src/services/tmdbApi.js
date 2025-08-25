const API_BASE_URL = 'https://api.themoviedb.org/3'

const API_KEY = import.meta.env.VITE_TMDB_API_TOKEN

if (!API_KEY) {
  console.error('❌ Clé API TMDb manquante ! Vérifiez votre fichier .env')
}

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const handleApiResponse = async (response, errorContext) => {
  if (!response.ok) {
    if (response.status === 400) {
      console.warn(`⚠️ ${errorContext}: Page inexistante ou paramètres invalides`)
      return {
        results: [],
        total_pages: 0,
        total_results: 0,
        page: 1
      }
    }
    throw new Error(`Erreur HTTP: ${response.status}`)
  }
  return await response.json()
}

export const searchMovies = async (query, page = 1) => {
  try {
    const safePage = Math.min(Math.max(1, page), 500)
    
    const response = await fetch(
      `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${safePage}&language=fr-FR`,
      options
    )
    
    const data = await handleApiResponse(response, 'Recherche de films')
    return data
  } catch (error) {
    console.error('Erreur lors de la recherche:', error)
    return {
      results: [],
      total_pages: 0,
      total_results: 0,
      page: 1
    }
  }
}

export const getPopularMovies = async (page = 1) => {
  try {
    const safePage = Math.min(Math.max(1, page), 500)
    
    const response = await fetch(
      `${API_BASE_URL}/movie/popular?page=${safePage}&language=fr-FR`,
      options
    )
    
    const data = await handleApiResponse(response, 'Films populaires')
    return data
  } catch (error) {
    console.error('Erreur lors de la récupération des films populaires:', error)
    return {
      results: [],
      total_pages: 0,
      total_results: 0,
      page: 1
    }
  }
}

export const getGenres = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/genre/movie/list?language=fr-FR`,
      options
    )
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`)
    }
    
    const data = await response.json()
    return data.genres || []
  } catch (error) {
    console.error('Erreur lors de la récupération des genres:', error)
    return []
  }
}

export const getMoviesByGenre = async (genreId, page = 1) => {
  try {
    const safePage = Math.min(Math.max(1, page), 500)
    
    const response = await fetch(
      `${API_BASE_URL}/discover/movie?with_genres=${genreId}&page=${safePage}&language=fr-FR&sort_by=popularity.desc`,
      options
    )
    
    const data = await handleApiResponse(response, `Films du genre ${genreId}`)
    return data
  } catch (error) {
    console.error('Erreur lors de la récupération des films par genre:', error)
    return {
      results: [],
      total_pages: 0,
      total_results: 0,
      page: 1
    }
  }
}

export const getMovieDetails = async (movieId) => {
  try {
    if (!movieId || isNaN(movieId)) {
      console.warn(`⚠️ ID de film invalide: ${movieId}`)
      return null
    }
    
    const response = await fetch(
      `${API_BASE_URL}/movie/${movieId}?language=fr-FR&append_to_response=credits,reviews`,
      options
    )
    
    if (!response.ok) {
      if (response.status === 404) {
        console.warn(`⚠️ Film introuvable: ${movieId}`)
        return null
      }
      console.warn(`⚠️ Erreur HTTP ${response.status} pour le film ${movieId}`)
      return null
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.warn(`⚠️ Erreur lors de la récupération des détails du film ${movieId}:`, error.message)
    return null
  }
}

export const getMovieReviews = async (movieId, page = 1) => {
  try {
    if (!movieId || isNaN(movieId)) {
      return { results: [], total_pages: 0, total_results: 0 }
    }
    
    const safePage = Math.min(Math.max(1, page), 100)
    
    const response = await fetch(
      `${API_BASE_URL}/movie/${movieId}/reviews?page=${safePage}&language=fr-FR`,
      options
    )
    
    if (!response.ok) {
      console.warn(`⚠️ Impossible de récupérer les avis pour le film ${movieId}`)
      return { results: [], total_pages: 0, total_results: 0 }
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Erreur lors de la récupération des avis:', error)
    return { results: [], total_pages: 0, total_results: 0 }
  }
}