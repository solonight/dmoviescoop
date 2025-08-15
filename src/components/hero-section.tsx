"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { movies } from "@/lib/movies-data"

export function HeroSection() {
  const [currentMovie, setCurrentMovie] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const featuredMovies = movies.slice(0, 5)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMovie((prev) => (prev + 1) % featuredMovies.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [featuredMovies.length])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const movie = featuredMovies[currentMovie]

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={movie?.image_url || "/placeholder.svg?height=1080&width=1920"}
          alt={movie?.title || "Hero background"}
          fill
          className="object-cover scale-105 transition-transform duration-[10000ms]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 animate-fade-in leading-tight">
          MovieScope
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-200 mb-8 sm:mb-12 animate-fade-in-delay max-w-4xl mx-auto leading-relaxed">
          Découvrez, explorez et partagez vos films préférés
        </p>

        {movie && (
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 sm:p-6 lg:p-8 max-w-sm sm:max-w-md lg:max-w-lg mx-auto animate-slide-up border border-white/10">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3">{movie.title}</h3>
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 mb-4 sm:mb-6 leading-relaxed">
              {movie.summary}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <span className="text-yellow-400 font-semibold text-lg">★ {movie.rating}</span>
              <span className="text-gray-400">{movie.year}</span>
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">{movie.genre}</span>
            </div>
          </div>
        )}
      </div>

      {/* Movie Indicators */}
      <div className="absolute bottom-20 sm:bottom-24 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredMovies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentMovie(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentMovie ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to movie ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/80 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
