import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Film, Users, Star, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      {/* ...existing code... */}
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            À propos de MovieScope
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Votre destination ultime pour découvrir, explorer et partager vos
            films préférés avec une communauté passionnée de cinéphiles.
          </p>
        </div>
      </section>
      {/* ...existing code... */}
      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Notre Mission
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                MovieScope a été créé avec une vision simple : rendre la
                découverte de films exceptionnels accessible à tous. Nous
                croyons que chaque film a une histoire à raconter et que chaque
                spectateur mérite de trouver son prochain coup de cœur
                cinématographique.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Notre plateforme combine des critiques expertes, des
                recommandations personnalisées et une interface moderne pour
                créer une expérience unique de découverte cinématographique.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gray-800 rounded-lg">
                <Film className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">1000+</h3>
                <p className="text-gray-400">Films référencés</p>
              </div>
              <div className="text-center p-6 bg-gray-800 rounded-lg">
                <Users className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">50K+</h3>
                <p className="text-gray-400">Utilisateurs actifs</p>
              </div>
              <div className="text-center p-6 bg-gray-800 rounded-lg">
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">100K+</h3>
                <p className="text-gray-400">Critiques publiées</p>
              </div>
              <div className="text-center p-6 bg-gray-800 rounded-lg">
                <Heart className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">95%</h3>
                <p className="text-gray-400">Satisfaction utilisateur</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ...existing code... */}
      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Pourquoi choisir MovieScope ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Film className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Catalogue Complet
              </h3>
              <p className="text-gray-300">
                Des classiques intemporels aux dernières sorties, découvrez une
                sélection soigneusement curatée de films de tous genres et
                toutes époques.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Critiques Expertes
              </h3>
              <p className="text-gray-300">
                Bénéficiez d'analyses approfondies et de critiques objectives
                rédigées par des passionnés de cinéma pour vous aider dans vos
                choix.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Communauté Active
              </h3>
              <p className="text-gray-300">
                Rejoignez une communauté de cinéphiles passionnés, partagez vos
                découvertes et découvrez de nouveaux films grâce aux
                recommandations.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ...existing code... */}
      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Notre Équipe</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            MovieScope est développé par une équipe passionnée de développeurs
            et de cinéphiles qui partagent la même vision : rendre le cinéma
            accessible et découvrable pour tous.
          </p>
          <p className="text-gray-400">
            Nous travaillons constamment à améliorer votre expérience et à
            enrichir notre catalogue avec les meilleurs films du monde entier.
          </p>
        </div>
      </section>
      {/* ...existing code... */}
      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Prêt à découvrir votre prochain film préféré ?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Explorez notre collection et laissez-vous surprendre par des
            recommandations personnalisées.
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Découvrir les films
          </Link>
        </div>
      </section>
    </div>
  );
}
