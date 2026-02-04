import Link from 'next/link';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-gradient pt-20">
        <div className="section-container relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-in">
              <h1 className="heading-xl text-pearl-900 mb-6">
                Votre informatique{' '}
                <span className="text-sage-700">entre de bonnes mains</span>
              </h1>
              <p className="text-xl text-pearl-700 mb-10 max-w-2xl mx-auto leading-relaxed">
                L'expertise IT au service de votre croissance. Solutions sur mesure pour professionnels et particuliers à Bruxelles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary text-lg px-10 py-5">
                  Demander un devis personnalisé
                </Link>
                <Link href="/services" className="btn-secondary text-lg px-10 py-5">
                  Découvrir nos services
                </Link>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-sage-600 text-white rounded-full mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-pearl-900">Support Réactif</p>
                <p className="text-xs text-pearl-600">Réponse rapide</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-sage-600 text-white rounded-full mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-pearl-900">Disponible 6j/7</p>
                <p className="text-xs text-pearl-600">Lun-Sam, 9h-18h</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-sage-600 text-white rounded-full mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-pearl-900">Expertise Certifiée</p>
                <p className="text-xs text-pearl-600">Professionnels qualifiés</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative gradient blob */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-sage-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-pearl-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Partners Bar */}
      <section className="py-12 bg-white border-y border-pearl-100">
        <div className="section-container">
          <p className="text-center text-sm text-pearl-500 mb-8 uppercase tracking-wide font-medium">
            Partenaires de confiance
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40 grayscale">
            <span className="text-2xl font-bold text-pearl-700">Apple</span>
            <span className="text-2xl font-bold text-pearl-700">Microsoft</span>
            <span className="text-2xl font-bold text-pearl-700">Dell</span>
            <span className="text-2xl font-bold text-pearl-700">HP</span>
            <span className="text-2xl font-bold text-pearl-700">Cisco</span>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg text-pearl-900 mb-6">
                Une approche humaine de l&apos;IT
              </h2>
              <p className="text-lg text-pearl-700 mb-6 leading-relaxed">
                Chez mr.net, nous croyons que la technologie doit simplifier votre quotidien, pas le compliquer. Notre équipe de professionnels passionnés met son expertise au service de votre réussite.
              </p>
              <p className="text-lg text-pearl-700 mb-8 leading-relaxed">
                Que vous soyez une entreprise en pleine croissance ou un professionnel indépendant, nous concevons des solutions IT sur mesure qui répondent précisément à vos besoins, avec un accompagnement personnalisé à chaque étape.
              </p>
              <Link href="/about" className="btn-primary">
                En savoir plus sur nous
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square bg-sage-100 rounded-3xl flex items-center justify-center">
                <svg className="w-48 h-48 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-pearl-900 mb-4">
              Nos services IT professionnels
            </h2>
            <p className="text-xl text-pearl-600 max-w-2xl mx-auto">
              Des solutions complètes pour tous vos besoins informatiques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1: Création Web Pro */}
            <div className="card group hover:border-sage-200">
              <div className="w-14 h-14 bg-sage-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage-600 transition-colors">
                <svg className="w-7 h-7 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-pearl-900 mb-3">
                Création Web Pro
              </h3>
              <p className="text-pearl-600 mb-4">
                Sites web sur mesure pour professionnels. Design moderne, performances optimales et référencement SEO inclus.
              </p>
              <Link href="/services#web" className="text-sage-700 font-medium hover:text-sage-800 inline-flex items-center group">
                En savoir plus
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Service 2: Dépannage Mac/PC */}
            <div className="card group hover:border-sage-200">
              <div className="w-14 h-14 bg-sage-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage-600 transition-colors">
                <svg className="w-7 h-7 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-pearl-900 mb-3">
                Dépannage Mac/PC
              </h3>
              <p className="text-pearl-600 mb-4">
                Résolution rapide de pannes, bugs système, plantages et problèmes de lenteur sur tous types d'ordinateurs.
              </p>
              <Link href="/services#depannage" className="text-sage-700 font-medium hover:text-sage-800 inline-flex items-center group">
                En savoir plus
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Service 3: Assistance à distance */}
            <div className="card group hover:border-sage-200">
              <div className="w-14 h-14 bg-sage-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage-600 transition-colors">
                <svg className="w-7 h-7 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-pearl-900 mb-3">
                Assistance à distance
              </h3>
              <p className="text-pearl-600 mb-4">
                Support en ligne sécurisé pour résoudre vos problèmes rapidement, sans déplacement nécessaire.
              </p>
              <Link href="/services#assistance" className="text-sage-700 font-medium hover:text-sage-800 inline-flex items-center group">
                En savoir plus
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Service 4: Installation Réseau */}
            <div className="card group hover:border-sage-200">
              <div className="w-14 h-14 bg-sage-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage-600 transition-colors">
                <svg className="w-7 h-7 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-pearl-900 mb-3">
                Installation Réseau
              </h3>
              <p className="text-pearl-600 mb-4">
                Configuration professionnelle de réseaux Wi-Fi, Ethernet, box internet et partage de périphériques.
              </p>
              <Link href="/services#reseau" className="text-sage-700 font-medium hover:text-sage-800 inline-flex items-center group">
                En savoir plus
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Service 5: Maintenance Préventive */}
            <div className="card group hover:border-sage-200">
              <div className="w-14 h-14 bg-sage-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage-600 transition-colors">
                <svg className="w-7 h-7 text-sage-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-pearl-900 mb-3">
                Maintenance Préventive
              </h3>
              <p className="text-pearl-600 mb-4">
                Optimisation régulière, mises à jour système et nettoyage pour prévenir les problèmes avant qu'ils surviennent.
              </p>
              <Link href="/services#maintenance" className="text-sage-700 font-medium hover:text-sage-800 inline-flex items-center group">
                En savoir plus
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Additional Services CTA */}
            <div className="card bg-sage-600 text-white border-sage-700">
              <h3 className="text-xl font-semibold mb-3">
                Services personnalisés
              </h3>
              <p className="text-sage-100 mb-6">
                Besoin d'une solution spécifique ? Contactez-nous pour discuter de votre projet.
              </p>
              <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-white text-sage-700 rounded-lg hover:bg-pearl-50 transition-all font-medium">
                Contactez-nous
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="heading-lg text-pearl-900 mb-4">
              Pourquoi choisir mr.net ?
            </h2>
            <p className="text-xl text-pearl-600">
              Une expertise technique combinée à une approche centrée sur vos besoins
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-pearl-900 mb-3">
                Solutions sur mesure
              </h3>
              <p className="text-pearl-600">
                Chaque entreprise est unique. Nos solutions sont entièrement personnalisées selon vos besoins spécifiques et votre budget.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-pearl-900 mb-3">
                Sécurité & Conformité
              </h3>
              <p className="text-pearl-600">
                Protection de vos données et respect des normes RGPD. Votre sécurité informatique est notre priorité absolue.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-pearl-900 mb-3">
                Approche centrée client
              </h3>
              <p className="text-pearl-600">
                Communication transparente, disponibilité maximale et accompagnement personnalisé à chaque étape de votre projet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="heading-lg text-pearl-900 mb-2">
                Insights & Actualités
              </h2>
              <p className="text-pearl-600">
                Restez informé des dernières tendances IT
              </p>
            </div>
            <Link href="/blog" className="btn-secondary hidden md:inline-flex">
              Voir tous les articles
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[1, 2, 3].map((i) => (
              <article key={i} className="card group cursor-pointer">
                <div className="aspect-video bg-sage-100 rounded-xl mb-6 flex items-center justify-center">
                  <svg className="w-12 h-12 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="text-sm text-sage-700 font-medium mb-2">IT & Sécurité</div>
                <h3 className="text-lg font-semibold text-pearl-900 mb-3 group-hover:text-sage-700 transition-colors">
                  Article à venir {i}
                </h3>
                <p className="text-pearl-600 text-sm mb-4">
                  Découvrez nos conseils et bonnes pratiques pour optimiser votre infrastructure IT...
                </p>
                <div className="text-sm text-pearl-500">
                  Bientôt disponible
                </div>
              </article>
            ))}
          </div>

          <div className="text-center md:hidden">
            <Link href="/blog" className="btn-secondary">
              Voir tous les articles
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTA />
    </>
  );
}
