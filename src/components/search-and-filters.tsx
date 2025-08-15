"use client"

import React from "react"

import { useState } from "react"
import { Search, Filter, X, Star } from "lucide-react"
import type { Movie } from "@/lib/movies-data"

interface SearchAndFiltersProps {
  movies: Movie[]
  onFilteredMovies: (movies: Movie[]) => void
}

export function SearchAndFilters({ movies, onFilteredMovies }: SearchAndFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("")
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState("title")
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  // Get unique genres from movies
  const genres = Array.from(new Set(movies.map((movie) => movie.genre))).sort()

  // Filter and sort movies
  const filterMovies = () => {
    const filtered = movies.filter((movie) => {
      const matchesSearch =
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.summary.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesGenre = !selectedGenre || movie.genre === selectedGenre
      const matchesRating = movie.rating >= minRating

      return matchesSearch && matchesGenre && matchesRating
    })

    // Sort movies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "year":
          return b.year - a.year
        case "title":
        default:
          return a.title.localeCompare(b.title)
      }
    })

    onFilteredMovies(filtered)
  }

  // Apply filters whenever any filter changes
  React.useEffect(() => {
    filterMovies()
  }, [searchTerm, selectedGenre, minRating, sortBy, movies])

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedGenre("")
    setMinRating(0)
    setSortBy("title")
  }

  const hasActiveFilters = searchTerm || selectedGenre || minRating > 0 || sortBy !== "title"

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gray-700/50 mb-8">
      {/* Search Bar */}
      <div className="relative mb-4 sm:mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un film par titre ou description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          />
        </div>
      </div>

      {/* Filters Toggle Button (Mobile) */}
      <div className="flex items-center justify-between mb-4 sm:hidden">
        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
        >
          <Filter className="w-5 h-5" />
          <span>Filtres</span>
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors"
          >
            <X className="w-4 h-4" />
            <span className="text-sm">Effacer</span>
          </button>
        )}
      </div>

      {/* Filters */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${isFiltersOpen ? "block" : "hidden sm:grid"}`}
      >
        {/* Genre Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          >
            <option value="">Tous les genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        {/* Rating Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Note minimale</label>
          <div className="relative">
            <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400 w-4 h-4" />
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full pl-10 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            >
              <option value={0}>Toutes les notes</option>
              <option value={7}>7+ ⭐</option>
              <option value={8}>8+ ⭐⭐</option>
              <option value={9}>9+ ⭐⭐⭐</option>
            </select>
          </div>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Trier par</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          >
            <option value="title">Titre (A-Z)</option>
            <option value="rating">Note (↓)</option>
            <option value="year">Année (↓)</option>
          </select>
        </div>

        {/* Clear Filters (Desktop) */}
        <div className="hidden sm:flex items-end">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center justify-center space-x-2 w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 hover:text-red-300 border border-red-600/30 rounded-lg transition-all duration-300"
            >
              <X className="w-4 h-4" />
              <span>Effacer filtres</span>
            </button>
          )}
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-700/50">
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center px-3 py-1 bg-blue-600/20 text-blue-400 text-sm rounded-full border border-blue-600/30">
                Recherche: "{searchTerm}"
              </span>
            )}
            {selectedGenre && (
              <span className="inline-flex items-center px-3 py-1 bg-green-600/20 text-green-400 text-sm rounded-full border border-green-600/30">
                Genre: {selectedGenre}
              </span>
            )}
            {minRating > 0 && (
              <span className="inline-flex items-center px-3 py-1 bg-yellow-600/20 text-yellow-400 text-sm rounded-full border border-yellow-600/30">
                Note: {minRating}+ ⭐
              </span>
            )}
            {sortBy !== "title" && (
              <span className="inline-flex items-center px-3 py-1 bg-purple-600/20 text-purple-400 text-sm rounded-full border border-purple-600/30">
                Tri: {sortBy === "rating" ? "Note" : "Année"}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
