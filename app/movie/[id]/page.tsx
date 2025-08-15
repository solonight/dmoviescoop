import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { movies } from "@/lib/movies-data"
import { MovieDetailsContent } from "@/components/movie-details-content"
import { RelatedMovies } from "@/components/related-movies"
import { Navigation } from "@/components/navigation"
import { ArrowLeft, Star, Calendar, Film } from "lucide-react"

interface MoviePageProps {
  params: {
    id: string
  }
}

export default function MoviePage({ params }: MoviePageProps) {
  const movieId = Number.parseInt(params.id)
  const movie = movies.find((m) => m.id === movieId)

  if (!movie) {
    notFound()
  }

  const relatedMovies = movies.filter((m) => m.genre === movie.genre && m.id !== movie.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <Navigation />

      {/* Back Button */}
      <div className="pt-20 pb-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-300 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour aux films
          </Link>
        </div>
      </div>

      {/* Movie Hero Section */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Movie Poster */}
            <div className="lg:col-span-1">
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={movie.image_url || "/placeholder.svg"}
                  alt={movie.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Movie Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{movie.title}</h1>

                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center space-x-2">
                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                    <span className="text-yellow-400 text-xl font-semibold">{movie.rating}</span>
                    <span className="text-gray-400">/10</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">{movie.year}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Film className="w-5 h-5 text-gray-400" />
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">{movie.genre}</span>
                  </div>
                </div>
              </div>

              <MovieDetailsContent summary={movie.summary} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Movies */}
      {relatedMovies.length > 0 && <RelatedMovies movies={relatedMovies} genre={movie.genre} />}
    </div>
  )
}
