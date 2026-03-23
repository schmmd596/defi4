import Link from 'next/link';
import { FaBook, FaPencilAlt, FaRobot, FaCalendarAlt, FaCalculator, FaAtom, FaLeaf, FaArrowRight, FaStar, FaQuoteLeft, FaGraduationCap, FaHeart } from 'react-icons/fa';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <h1 className="text-xl font-bold text-white">
              BacPrep
            </h1>
          </div>
          <div className="flex gap-2.5">
            <Link
              href="/login"
              className="px-4 py-2 text-sm text-white border border-white/25 rounded-xl font-medium hover:bg-white/10 transition-all duration-300"
            >
              Se connecter
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm bg-white text-emerald-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-lg shadow-black/10"
            >
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 animate-gradient">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-emerald-300/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        <div className="max-w-7xl mx-auto px-6 py-24 relative z-[1]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white/90 px-4 py-2 rounded-full text-xs font-medium mb-8 border border-white/10 animate-fade-in">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Plateforme 100% gratuite
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Prepare ton Bac{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-300">avec l&apos;IA</span>
            </h1>
            <p className="text-base md:text-lg text-white/75 mb-10 leading-relaxed max-w-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Cours, exercices, annales corriges et un assistant IA personnel pour reussir ton baccalaureat mauritanien.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all duration-300 hover:shadow-2xl shadow-lg group"
              >
                Commencer gratuitement
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/25 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Se connecter
              </Link>
            </div>
            {/* Social proof */}
            <div className="flex items-center gap-4 mt-10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex -space-x-2">
                {[...'AMSK'].map((l, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">{l}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-amber-400 text-xs" />
                  ))}
                </div>
                <p className="text-white/60 text-xs">Rejoint par +500 eleves</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-medium mb-4">
              <FaStar className="text-emerald-500" />
              Fonctionnalites
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Tout ce qu&apos;il te faut pour reussir
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Une plateforme complete avec les meilleurs outils pour preparer ton baccalaureat.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <FaBook className="text-xl" />,
                title: 'Cours complets',
                description: 'Des cours structures et detailles pour chaque matiere du programme.',
                gradient: 'from-blue-500 to-indigo-600',
                bg: 'bg-blue-50',
                iconColor: 'text-blue-600',
              },
              {
                icon: <FaPencilAlt className="text-xl" />,
                title: 'Exercices corriges',
                description: 'Des centaines d\'exercices avec corrections detaillees et explications.',
                gradient: 'from-purple-500 to-pink-600',
                bg: 'bg-purple-50',
                iconColor: 'text-purple-600',
              },
              {
                icon: <FaRobot className="text-xl" />,
                title: 'Assistant IA',
                description: 'Un tuteur intelligent qui repond a toutes tes questions 24h/24.',
                gradient: 'from-emerald-500 to-teal-600',
                bg: 'bg-emerald-50',
                iconColor: 'text-emerald-600',
              },
              {
                icon: <FaCalendarAlt className="text-xl" />,
                title: 'Planning de revision',
                description: 'Organise tes revisions avec un planning personnalise et intelligent.',
                gradient: 'from-orange-500 to-amber-600',
                bg: 'bg-orange-50',
                iconColor: 'text-orange-600',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-transparent"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500 ${feature.iconColor}`}>
                  {feature.icon}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-20 px-6 bg-gray-50/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-medium mb-4">
              <FaGraduationCap className="text-emerald-500" />
              Matieres
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Les matieres couvertes
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Toutes les matieres scientifiques du baccalaureat mauritanien series C et D.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <FaCalculator className="text-3xl" />,
                title: 'Mathematiques',
                description: 'Analyse, algebre, geometrie, probabilites et statistiques.',
                gradient: 'from-blue-500 to-indigo-600',
                lightGradient: 'from-blue-50 to-indigo-50',
              },
              {
                icon: <FaAtom className="text-3xl" />,
                title: 'Physique',
                description: 'Mecanique, electricite, optique, ondes et physique moderne.',
                gradient: 'from-purple-500 to-pink-600',
                lightGradient: 'from-purple-50 to-pink-50',
              },
              {
                icon: <FaLeaf className="text-3xl" />,
                title: 'Sciences Naturelles',
                description: 'Biologie cellulaire, genetique, ecologie et geologie.',
                gradient: 'from-emerald-500 to-teal-600',
                lightGradient: 'from-emerald-50 to-teal-50',
              },
            ].map((subject, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-transparent"
              >
                <div className={`h-32 bg-gradient-to-br ${subject.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/5"></div>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <div className="text-white/90 group-hover:scale-110 transition-transform duration-500">
                    {subject.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{subject.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{subject.description}</p>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors group/link"
                  >
                    Commencer
                    <FaArrowRight className="text-xs group-hover/link:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-medium mb-4">
              <FaHeart className="text-amber-500" />
              Temoignages
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Ce que disent nos eleves
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Des centaines d&apos;eleves utilisent BacPrep pour preparer leur baccalaureat.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Aminata S.',
                serie: 'Serie C',
                text: 'Grace a BacPrep, j\'ai pu reviser mes maths de maniere structuree. L\'assistant IA m\'a aide a comprendre les concepts difficiles. J\'ai eu 16/20 au Bac !',
                score: '16/20',
              },
              {
                name: 'Mohamed K.',
                serie: 'Serie D',
                text: 'Les exercices corriges sont tres bien faits. Le planning de revision m\'a permis de m\'organiser efficacement. Je recommande a tous les eleves.',
                score: '15/20',
              },
              {
                name: 'Fatima B.',
                serie: 'Serie C',
                text: 'L\'assistant IA est incroyable ! Il repond a toutes mes questions comme un vrai professeur. Les annales corrigees m\'ont beaucoup aide pour me preparer.',
                score: '17/20',
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-1 relative"
              >
                <FaQuoteLeft className="text-emerald-100 text-3xl mb-4" />
                <p className="text-sm text-gray-600 leading-relaxed mb-5">
                  {testimonial.text}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-xs text-gray-400">{testimonial.serie}</p>
                    </div>
                  </div>
                  <div className="bg-emerald-50 px-2.5 py-1 rounded-lg">
                    <p className="text-xs font-bold text-emerald-700">{testimonial.score}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-teal-400/5 rounded-full blur-2xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-[1]">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            Pret a reussir ton Bac ?
          </h2>
          <p className="text-base text-white/75 mb-8 max-w-2xl mx-auto">
            Rejoins des milliers d&apos;eleves qui utilisent BacPrep pour se preparer au baccalaureat.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all duration-300 hover:shadow-2xl shadow-lg group"
          >
            Creer mon compte gratuitement
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">B</span>
                </div>
                <span className="text-lg font-bold text-white">BacPrep</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Plateforme de preparation au baccalaureat mauritanien avec intelligence artificielle.
              </p>
            </div>

            {/* Plateforme */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Plateforme</h4>
              <div className="space-y-2">
                <Link href="/register" className="block text-xs hover:text-white transition-colors">Inscription</Link>
                <Link href="/login" className="block text-xs hover:text-white transition-colors">Connexion</Link>
                <span className="block text-xs">Cours en ligne</span>
                <span className="block text-xs">Exercices</span>
              </div>
            </div>

            {/* Matieres */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Matieres</h4>
              <div className="space-y-2">
                <span className="block text-xs">Mathematiques</span>
                <span className="block text-xs">Physique</span>
                <span className="block text-xs">Sciences Naturelles</span>
                <span className="block text-xs">Annales du Bac</span>
              </div>
            </div>

            {/* Outils */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Outils</h4>
              <div className="space-y-2">
                <span className="block text-xs">Assistant IA</span>
                <span className="block text-xs">Planning de revision</span>
                <span className="block text-xs">Suivi de progression</span>
                <span className="block text-xs">Mode hors-ligne</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-gray-500">
              &copy; 2025 BacPrep. Tous droits reserves.
            </p>
            <p className="text-xs text-gray-600">
              Fait avec <FaHeart className="inline text-red-500 text-[10px]" /> en Mauritanie
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
