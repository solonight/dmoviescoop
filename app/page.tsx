"use client";
import { HeroSection } from "@/components/hero-section";
import { Navigation } from "@/components/navigation";
import { MovieCard } from "@/components/movie-card";
import { SearchAndFilters } from "@/components/search-and-filters";
import { useState } from "react";
import { movies } from "@/lib/movies-data";

export default function Home() {
  const [filteredMovies, setFilteredMovies] = useState(movies);

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <HeroSection />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <SearchAndFilters
          movies={movies}
          onFilteredMovies={setFilteredMovies}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>
    </div>
  );
}
