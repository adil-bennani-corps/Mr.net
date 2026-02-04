import Link from 'next/link';

export const metadata = {
  title: 'Blog IT & Actualités',
  description: 'Découvrez nos articles, conseils et actualités sur l\'informatique, la cybersécurité, les tendances technologiques et les bonnes pratiques IT.',
};

export default function BlogPage() {
  // Placeholder blog posts
  const blogPosts = [
    {
      id: 1,
      category: 'Cybersécurité',
      title: '10 conseils essentiels pour sécuriser votre entreprise',
      excerpt: 'La cybersécurité n\'est plus une option. Découvrez les 10 mesures indispensables pour protéger votre infrastructure IT contre les menaces modernes.',
      date: 'À venir',
      readTime: '5 min',
      image: null,
    },
    {
      id: 2,
      category: 'Maintenance',
      title: 'Pourquoi la maintenance préventive vous fait économiser',
      excerpt: 'Un système bien entretenu, c\'est moins de pannes et plus de productivité. Découvrez comment la maintenance préventive optimise vos coûts IT.',
      date: 'À venir',
      readTime: '4 min',
      image: null,
    },
    {
      id: 3,
      category: 'Réseaux',
      title: 'Wi-Fi professionnel : Comment optimiser votre réseau',
      excerpt: 'Un réseau Wi-Fi lent ou instable peut paralyser votre activité. Nos conseils pour une infrastructure réseau performante et fiable.',
      date: 'À venir',
      readTime: '6 min',
      image: null,
    },
    {
      id: 4,
      category: 'Web',
      title: 'Site web professionnel : Les éléments indispensables',
      excerpt: 'Votre site web est votre vitrine digitale. Découvrez les fonctionnalités essentielles pour convertir vos visiteurs en clients.',
      date: 'À venir',
      readTime: '7 min',
      image: null,
    },
    {
      id: 5,
      category: 'Productivité',
      title: 'Les outils cloud qui transforment votre entreprise',
      excerpt: 'Le cloud computing révolutionne la façon de travailler. Découvrez les solutions cloud qui boostent la productivité de votre équipe.',
      date: 'À venir',
      readTime: '5 min',
      image: null,
    },
    {
      id: 6,
      category: 'Dépannage',
      title: 'Ordinateur lent ? Les causes et solutions',
      excerpt: 'Un ordinateur qui rame peut avoir de nombreuses causes. Diagnostic et solutions pour retrouver des performances optimales.',
      date: 'À venir',
      readTime: '4 min',
      image: null,
    },
  ];

  const categories = [
    'Tous',
    'Cybersécurité',
    'Maintenance',
    'Réseaux',
    'Web',
    'Productivité',
    'Dépannage',
  ];

  const categoryColors: Record<string, string> = {
    'Cybersécurité': 'bg-red-100 text-red-800',
    'Maintenance': 'bg-blue-100 text-blue-800',
    'Réseaux': 'bg-purple-100 text-purple-800',
    'Web': 'bg-green-100 text-green-800',
    'Productivité': 'bg-yellow-100 text-yellow-800',
    'Dépannage': 'bg-orange-100 text-orange-800',
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl text-pearl-900 mb-6">
              Blog & <span className="text-sage-700">Actualités IT</span>
            </h1>
            <p className="text-xl text-pearl-700 leading-relaxed">
              Conseils, bonnes pratiques et actualités pour optimiser votre infrastructure informatique
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-pearl-200">
        <div className="section-container">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  category === 'Tous'
                    ? 'bg-sage-600 text-white'
                    : 'bg-pearl-100 text-pearl-700 hover:bg-pearl-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="card group cursor-pointer hover:border-sage-200">
                {/* Image Placeholder */}
                <div className="aspect-video bg-sage-100 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                  <svg className="w-16 h-16 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>

                {/* Category Badge */}
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    categoryColors[post.category] || 'bg-pearl-100 text-pearl-800'
                  }`}>
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl font-semibold text-pearl-900 mb-3 group-hover:text-sage-700 transition-colors">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-pearl-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-pearl-500 pt-4 border-t border-pearl-100">
                  <span>{post.date}</span>
                  <span>{post.readTime} de lecture</span>
                </div>
              </article>
            ))}
          </div>

          {/* Coming Soon Message */}
          <div className="mt-16 text-center">
            <div className="inline-block p-8 bg-white rounded-2xl shadow-sm border border-pearl-200">
              <svg className="w-16 h-16 text-sage-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className="text-xl font-semibold text-pearl-900 mb-2">
                Articles à venir
              </h3>
              <p className="text-pearl-600 max-w-md">
                Notre blog sera bientôt enrichi avec des articles techniques, des guides pratiques et des analyses approfondies sur l&apos;IT.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div className="card bg-sage-600 text-white text-center">
              <h2 className="heading-md mb-4">
                Restez informé
              </h2>
              <p className="text-sage-100 mb-8 max-w-2xl mx-auto">
                Inscrivez-vous à notre newsletter pour recevoir nos derniers articles, conseils IT et actualités directement dans votre boîte mail.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-6 py-4 rounded-lg text-pearl-900 focus:ring-2 focus:ring-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-white text-sage-700 rounded-lg font-medium hover:bg-pearl-50 transition-colors whitespace-nowrap"
                >
                  S&apos;inscrire
                </button>
              </form>
              <p className="text-xs text-sage-200 mt-4">
                Pas de spam, uniquement du contenu de qualité. Désabonnement possible à tout moment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-pearl-900 mb-4">
              Ressources utiles
            </h2>
            <p className="text-xl text-pearl-600">
              Guides et documentation pour vous aider au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Link href="/services" className="card group hover:border-sage-200">
              <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sage-600 transition-colors">
                <svg className="w-6 h-6 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-pearl-900 mb-2 group-hover:text-sage-700 transition-colors">
                Guides de services
              </h3>
              <p className="text-pearl-600 text-sm">
                Documentation détaillée de tous nos services IT
              </p>
            </Link>

            <Link href="/contact" className="card group hover:border-sage-200">
              <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sage-600 transition-colors">
                <svg className="w-6 h-6 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-pearl-900 mb-2 group-hover:text-sage-700 transition-colors">
                FAQ
              </h3>
              <p className="text-pearl-600 text-sm">
                Réponses aux questions fréquentes
              </p>
            </Link>

            <Link href="/about" className="card group hover:border-sage-200">
              <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sage-600 transition-colors">
                <svg className="w-6 h-6 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-pearl-900 mb-2 group-hover:text-sage-700 transition-colors">
                À propos
              </h3>
              <p className="text-pearl-600 text-sm">
                Découvrez notre approche et nos valeurs
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
