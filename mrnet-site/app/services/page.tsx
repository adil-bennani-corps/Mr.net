import Link from 'next/link';
import CTA from '@/components/CTA';

export const metadata = {
  title: 'Nos Services IT Professionnels',
  description: 'Découvrez notre gamme complète de services IT : création web, dépannage informatique, assistance à distance, installation réseau et maintenance préventive à Bruxelles.',
};

export default function ServicesPage() {
  const services = [
    {
      id: 'web',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      ),
      title: 'Création Web Professionnelle',
      subtitle: 'Exclusivement pour les professionnels',
      description: 'Votre présence en ligne est votre vitrine digitale. Nous créons des sites web modernes, performants et optimisés pour convertir vos visiteurs en clients.',
      features: [
        'Design sur mesure et responsive',
        'Optimisation SEO et performances',
        'Intégration CMS (WordPress, etc.)',
        'E-commerce et solutions métier',
        'Maintenance et hébergement',
        'Formation à la gestion du site',
      ],
      pricing: 'Sur devis personnalisé',
      cta: 'Demander un devis web',
    },
    {
      id: 'depannage',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      ),
      title: 'Dépannage Mac/PC',
      subtitle: 'Résolution rapide de tous vos problèmes informatiques',
      description: 'Ordinateur qui plante, écran bleu, lenteurs insupportables ? Notre équipe intervient rapidement pour diagnostiquer et résoudre tous vos problèmes informatiques.',
      features: [
        'Diagnostic complet du système',
        'Résolution de bugs et erreurs',
        'Suppression de virus et malwares',
        'Optimisation des performances',
        'Récupération de données',
        'Réparation système',
      ],
      pricing: 'À partir de 55€/h',
      cta: 'Demander une intervention',
    },
    {
      id: 'assistance',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      ),
      title: 'Assistance à Distance',
      subtitle: 'Support en ligne sécurisé',
      description: 'Pas besoin de déplacement ! Nous prenons le contrôle de votre ordinateur à distance de manière sécurisée pour résoudre vos problèmes rapidement.',
      features: [
        'Connexion sécurisée et cryptée',
        'Résolution en temps réel',
        'Configuration logiciels',
        'Formation et accompagnement',
        'Installation et mises à jour',
        'Support technique réactif',
      ],
      pricing: 'Particuliers: 55€/h | Pro: 85€ HT/h',
      cta: 'Obtenir de l\'aide maintenant',
    },
    {
      id: 'reseau',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      ),
      title: 'Installation & Configuration Réseau',
      subtitle: 'Infrastructure réseau professionnelle',
      description: 'Un réseau bien configuré est la colonne vertébrale de votre entreprise. Nous installons et optimisons votre infrastructure pour une connectivité optimale.',
      features: [
        'Installation Wi-Fi professionnel',
        'Configuration réseau Ethernet',
        'Paramétrage box et routeurs',
        'Partage d\'imprimantes et fichiers',
        'Sécurisation du réseau',
        'Optimisation des performances',
      ],
      pricing: 'Pro: 85€ HT/h (déplacement inclus sur Bruxelles)',
      cta: 'Planifier une installation',
    },
    {
      id: 'maintenance',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      ),
      title: 'Maintenance Préventive',
      subtitle: 'Prévenir plutôt que guérir',
      description: 'Un système bien entretenu, c\'est moins de pannes et plus de productivité. Nous assurons la maintenance régulière de votre parc informatique.',
      features: [
        'Nettoyage système régulier',
        'Mises à jour de sécurité',
        'Optimisation des performances',
        'Sauvegarde automatisée',
        'Surveillance proactive',
        'Rapports de santé IT',
      ],
      pricing: 'Forfaits mensuels sur devis',
      cta: 'Découvrir nos forfaits',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl text-pearl-900 mb-6">
              Services IT <span className="text-sage-700">sur mesure</span>
            </h1>
            <p className="text-xl text-pearl-700 leading-relaxed">
              Des solutions complètes pour tous vos besoins informatiques, adaptées à votre activité et votre budget.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-20 ${index % 2 === 0 ? 'bg-white' : 'bg-pearl-50'}`}
        >
          <div className="section-container">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}>
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-2xl mb-6">
                  <svg className="w-8 h-8 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {service.icon}
                  </svg>
                </div>
                <h2 className="heading-md text-pearl-900 mb-2">
                  {service.title}
                </h2>
                <p className="text-sage-700 font-medium mb-6">
                  {service.subtitle}
                </p>
                <p className="text-lg text-pearl-700 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="mb-8">
                  <h3 className="font-semibold text-pearl-900 mb-4">Ce qui est inclus :</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-pearl-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between p-6 bg-sage-50 rounded-xl mb-6">
                  <div>
                    <p className="text-sm text-pearl-600 mb-1">Tarif</p>
                    <p className="text-xl font-semibold text-sage-700">{service.pricing}</p>
                  </div>
                  <Link href="/contact" className="btn-primary">
                    {service.cta}
                  </Link>
                </div>
              </div>

              {/* Visual */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="aspect-square bg-sage-100 rounded-3xl flex items-center justify-center">
                  <svg className="w-48 h-48 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {service.icon}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Pricing Overview */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-lg text-pearl-900 text-center mb-12">
              Nos tarifs
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Particuliers */}
              <div className="card border-2 border-pearl-200">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-semibold text-pearl-900 mb-2">
                    Particuliers
                  </h3>
                  <div className="text-4xl font-bold text-sage-700 mb-2">
                    55€<span className="text-2xl text-pearl-600">/heure</span>
                  </div>
                  <p className="text-pearl-600">Service à distance par défaut</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Diagnostic complet</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Optimisation système</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Suppression virus</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Déplacement inclus (Bruxelles)</span>
                  </li>
                </ul>
                <Link href="/contact" className="btn-secondary w-full text-center">
                  Demander une intervention
                </Link>
              </div>

              {/* Professionnels */}
              <div className="card border-2 border-sage-600 relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-sage-600 text-white text-sm font-medium rounded-full">
                  Recommandé
                </div>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-semibold text-pearl-900 mb-2">
                    Professionnels
                  </h3>
                  <div className="text-4xl font-bold text-sage-700 mb-2">
                    85€<span className="text-2xl text-pearl-600">/heure HT</span>
                  </div>
                  <p className="text-pearl-600">Service à distance par défaut</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Installation réseau pro</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Configuration périphériques</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Sauvegarde & Cloud</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Gestion emails professionnels</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Déplacement inclus (Bruxelles)</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-sage-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-pearl-700">Accès à la création web</span>
                  </li>
                </ul>
                <Link href="/contact" className="btn-primary w-full text-center">
                  Demander un devis pro
                </Link>
              </div>
            </div>

            <div className="mt-12 p-6 bg-sage-50 rounded-xl text-center">
              <p className="text-pearl-700">
                <strong>Horaires :</strong> Lundi-Samedi, 9h-18h | <strong>Zone :</strong> Bruxelles et environs
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Prêt à commencer ?"
        description="Discutons de vos besoins et trouvons ensemble la solution IT parfaite pour votre entreprise."
      />
    </>
  );
}
