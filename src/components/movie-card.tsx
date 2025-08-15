"use client"

import Link from "next/link"
import Image from "next/image"
import type { Movie } from "@/lib/movies-data"
import { Star, Calendar } from "lucide-react"

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <article className="bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:bg-gray-700/80 border border-gray-700/50 group-hover:border-blue-500/50">
        <div className="relative aspect-[2/3] sm:aspect-[3/4] md:aspect-[2/3] overflow-hidden">
          <Image
            src={movie.image_url || "/placeholder.svg"}
            alt={movie.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-yellow-400 font-medium text-xs">{movie.rating}</span>
          </div>
        </div>

        <div className="p-3 sm:p-4 lg:p-5">
          <h3 className="text-white font-semibold text-sm sm:text-base lg:text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors duration-300">
            {movie.title}
          </h3>

          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <div className="flex items-center space-x-1 text-gray-400">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{movie.year}</span>
            </div>
          </div>

          <p className="text-gray-300 text-xs sm:text-sm line-clamp-2 mb-2 sm:mb-3 leading-relaxed">{movie.summary}</p>

          <div className="flex items-center justify-between">
            <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs px-2 py-1 rounded-full font-medium">
              {movie.genre}
            </span>
            <span className="text-gray-500 text-xs group-hover:text-blue-400 transition-colors duration-300">
              Voir plus →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
