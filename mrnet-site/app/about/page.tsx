import Link from 'next/link';
import CTA from '@/components/CTA';

export const metadata = {
  title: 'À Propos',
  description: 'Découvrez mr.net, votre partenaire IT de confiance à Bruxelles. Une approche humaine des technologies pour des solutions informatiques qui fonctionnent.',
};

export default function AboutPage() {
  const values = [
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      ),
      title: 'Expertise',
      description: 'Une maîtrise technique approfondie alliée à une veille technologique constante pour vous offrir les meilleures solutions du marché.',
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      ),
      title: 'Proximité',
      description: 'Une équipe locale disponible et réactive. Nous privilégions le contact humain et l\'accompagnement personnalisé.',
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      ),
      title: 'Réactivité',
      description: 'Des interventions rapides et efficaces. Votre temps est précieux, nous le respectons avec des solutions sans délais inutiles.',
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      ),
      title: 'Sécurité',
      description: 'La protection de vos données est notre priorité absolue. Conformité RGPD et bonnes pratiques de cybersécurité garanties.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Contact & Analyse',
      description: 'Vous nous contactez et nous analysons ensemble vos besoins spécifiques.',
    },
    {
      step: '02',
      title: 'Proposition',
      description: 'Nous vous proposons une solution sur mesure avec un devis transparent et détaillé.',
    },
    {
      step: '03',
      title: 'Intervention',
      description: 'Nous intervenons rapidement avec professionnalisme, à distance ou sur site.',
    },
    {
      step: '04',
      title: 'Suivi',
      description: 'Nous restons disponibles pour assurer votre satisfaction et répondre à vos questions.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl text-pearl-900 mb-6">
              L&apos;IT <span className="text-sage-700">simplifié</span>
            </h1>
            <p className="text-xl text-pearl-700 leading-relaxed">
              Chez mr.net, nous transformons la complexité technologique en solutions simples et efficaces pour votre entreprise.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-lg text-pearl-900 mb-8 text-center">
              Notre mission
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-pearl-700 leading-relaxed mb-6">
                mr.net est né d&apos;une conviction simple : <strong>la technologie doit être au service des humains, et non l&apos;inverse.</strong> Dans un monde où l&apos;informatique devient de plus en plus complexe, nous avons choisi de mettre notre expertise au service d&apos;une approche claire, transparente et accessible.
              </p>
              <p className="text-lg text-pearl-700 leading-relaxed mb-6">
                Basés à Bruxelles, nous accompagnons professionnels et particuliers dans leur transformation digitale avec une philosophie unique : <strong>écouter, comprendre, et proposer exactement ce dont vous avez besoin</strong> — ni plus, ni moins.
              </p>
              <p className="text-lg text-pearl-700 leading-relaxed mb-6">
                Que vous soyez une PME en croissance, un professionnel indépendant ou un particulier, nous construisons avec vous des solutions IT qui fonctionnent vraiment, sans jargon technique inutile ni complications superflues.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-pearl-900 mb-4">
              Nos valeurs
            </h2>
            <p className="text-xl text-pearl-600 max-w-2xl mx-auto">
              Les principes qui guident chacune de nos interventions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-2xl mb-6">
                  <svg className="w-8 h-8 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {value.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-pearl-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-pearl-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-pearl-900 mb-4">
              Notre processus
            </h2>
            <p className="text-xl text-pearl-600 max-w-2xl mx-auto">
              Une méthodologie éprouvée pour votre satisfaction
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {process.map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-sage-600 text-white rounded-xl flex items-center justify-center text-xl font-bold">
                      {item.step}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-xl font-semibold text-pearl-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-pearl-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {index < process.length - 1 && index % 2 === 1 && (
                    <div className="hidden md:block absolute top-full left-8 w-0.5 h-8 bg-sage-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="card bg-sage-600 text-white text-center">
              <h2 className="heading-md mb-6">
                Notre engagement
              </h2>
              <p className="text-lg text-sage-100 mb-8 leading-relaxed">
                Chez mr.net, nous nous engageons à vous fournir un service de qualité, des solutions durables et un accompagnement continu. Votre réussite est notre priorité.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <div className="text-sage-200">Transparence</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">6j/7</div>
                  <div className="text-sage-200">Disponibilité</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">0</div>
                  <div className="text-sage-200">Frais cachés</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - Optional */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-lg text-pearl-900 mb-6">
              Une équipe passionnée
            </h2>
            <p className="text-lg text-pearl-700 leading-relaxed mb-8">
              Notre équipe de professionnels passionnés met son expertise au service de votre satisfaction. Formés aux dernières technologies et animés par l&apos;envie d&apos;aider, nous sommes votre partenaire IT de confiance.
            </p>
            <Link href="/contact" className="btn-primary">
              Rencontrons-nous
            </Link>
          </div>
        </div>
      </section>

      <CTA
        title="Travaillons ensemble"
        description="Découvrez comment mr.net peut transformer votre infrastructure IT et simplifier votre quotidien professionnel."
      />
    </>
  );
}
