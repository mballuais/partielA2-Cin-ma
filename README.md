# 🎬 CinéQuest

> Application web moderne de recherche et découverte de films

Une application React responsive utilisant l'API TMDb pour explorer le cinéma avec une interface élégante et intuitive.

![React](https://img.shields.io/badge/React-18.0+-blue.svg)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.0+-purple.svg)
![TMDb API](https://img.shields.io/badge/TMDb-API-green.svg)

## 🚀 Démarrage rapide

```bash
# Installation
git clone https://github.com/mballuais/partielA2-Cin-ma.git
cd cinequest
npm install

# Configuration
cp .env.example .env
# Ajoutez votre token TMDb dans .env

# Lancement
npm run dev
```

## 🛠️ Stack technique

- **React 18** + **Vite** - Framework et build tool modernes
- **React Router DOM** - Navigation SPA
- **Bootstrap 5** - UI responsive
- **TMDb API** - Base de données de films

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env` :

```env
VITE_TMDB_API_TOKEN=your_tmdb_bearer_token_here
```

**Obtenir un token TMDb :**
1. Compte sur [themoviedb.org](https://www.themoviedb.org/)
2. Paramètres → API → Demander une clé
3. Utilisez le **Bearer Token** (commence par `eyJ...`)

## 🎯 Fonctionnalités

- **🔍 Recherche intelligente** - Films par titre avec suggestions
- **🎭 Filtrage par genre** - Dropdown avec emojis
- **📄 Pagination moderne** - Navigation élégante (10 films/page)
- **🎬 Détails complets** - Synopsis, casting, avis spectateurs
- **📱 Design responsive** - Mobile-first, adaptatif
- **🏠 Navigation fluide** - Retour contextualisé, états persistants

## 🏗️ Architecture

```
src/
├── components/          # Composants UI réutilisables
│   ├── Header.jsx      # Navigation principale
│   ├── SearchBar.jsx   # Recherche avec effets
│   ├── GenreFilter.jsx # Dropdown de genres
│   ├── MovieCard.jsx   # Carte de film
│   ├── Pagination.jsx  # Navigation pages
│   └── MoviesStatus.jsx # Compteurs/statuts
├── pages/              # Vues principales
│   ├── Home.jsx       # Liste des films
│   └── MovieDetails.jsx # Détails + avis
├── services/          # Logique métier
│   └── tmdbApi.js    # Appels API TMDb
└── assets/           # Ressources statiques
```

## 🎨 Design System

- **Palette** : Dégradés violet/rose (#667eea → #f093fb)
- **Composants** : Coins arrondis, ombres subtiles, animations fluides
- **Responsive** : Bootstrap grid + breakpoints personnalisés
- **UX** : Micro-interactions, états hover, feedback visuel

## 🔧 Scripts

```bash
npm run dev     # Serveur de développement
npm run build   # Build de production
npm run preview # Aperçu production locale
npm run lint    # Vérification code
```

## 📦 Dépendances principales

```json
{
  "react": "^18.0.0",
  "react-router-dom": "^6.8.0",
  "bootstrap": "^5.3.0",
  "vite": "^5.0.0"
}
```

## 🚦 API TMDb

**Endpoints utilisés :**
- `/movie/popular` - Films populaires
- `/search/movie` - Recherche
- `/discover/movie` - Par genre
- `/movie/{id}` - Détails + casting
- `/movie/{id}/reviews` - Avis spectateurs

**Features :**
- Gestion d'erreurs silencieuse (console propre)
- Pagination intelligente (limite 500 pages)
- Cache et optimisations
- Support multilingue (fr-FR)

## 👨‍💻 Développement

**Choix techniques :**
- **Vite** pour le HMR rapide
- **Bootstrap** pour le responsive sans effort  
- **Composants fonctionnels** + hooks React
- **Fetch natif** pour les appels API
- **CSS-in-JS inline** pour les styles dynamiques

**Bonnes pratiques :**
- Gestion d'erreurs complète
- Props validation implicite
- Code splitting par route
- SEO-friendly (meta tags)

## 🔗 Liens utiles

- [Documentation React](https://react.dev)
- [Bootstrap Components](https://getbootstrap.com/docs/5.3/components)
- [TMDb API Docs](https://developer.themoviedb.org/docs)
- [Vite Guide](https://vitejs.dev/guide)

---

**CinéQuest** - Découvrez le cinéma avec style ✨
