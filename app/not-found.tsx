import Link from "next/link"
import { Home, Film } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8">
          <Film className="w-24 h-24 text-gray-600 mx-auto mb-4" />
          <h1 className="text-6xl font-bold text-white mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-300 mb-4">Film non trouvé</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Désolé, le film que vous recherchez n'existe pas ou a été supprimé de notre base de données.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          <Home className="w-5 h-5 mr-2" />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}
