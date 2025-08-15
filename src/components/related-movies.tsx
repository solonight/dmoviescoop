import Link from "next/link"
import Image from "next/image"
import type { Movie } from "@/lib/movies-data"
import { Star } from "lucide-react"
import styles from "./related-movies.module.css"

interface RelatedMoviesProps {
  movies: Movie[]
  genre: string
}

export function RelatedMovies({ movies, genre }: RelatedMoviesProps) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">Autres films {genre}</h2>

        {movies.length > 0 ? (
          <div className={styles.moviesGrid}>
            {movies.map((movie) => (
              <Link key={movie.id} href={`/movie/${movie.id}`} className={styles.movieCard}>
                <div className={styles.imageContainer}>
                  <Image
                    src={movie.image_url || "/placeholder.svg"}
                    alt={movie.title}
                    fill
                    className={styles.movieImage}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>

                <div className={styles.movieInfo}>
                  <h3 className={styles.movieTitle}>{movie.title}</h3>
                  <div className={styles.movieMeta}>
                    <span className={styles.movieYear}>{movie.year}</span>
                    <div className={styles.rating}>
                      <Star className={styles.starIcon} />
                      <span>{movie.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-400">Aucun autre film {genre} disponible pour le moment.</p>
          </div>
        )}
      </div>
    </section>
  )
}
