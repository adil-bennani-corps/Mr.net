export const metadata = {
  title: 'Mentions Légales & Politique de Confidentialité',
  description: 'Mentions légales, politique de confidentialité et informations RGPD de mr.net',
};

export default function LegalPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-pearl-50">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-xl text-pearl-900 mb-6">
              Mentions Légales
            </h1>
            <p className="text-lg text-pearl-700">
              Dernière mise à jour : Février 2026
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-6 bg-white border-b border-pearl-200 sticky top-20 z-40">
        <div className="section-container">
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#mentions" className="text-sm font-medium text-sage-700 hover:text-sage-800 transition-colors">
              Mentions légales
            </a>
            <span className="text-pearl-300">•</span>
            <a href="#privacy" className="text-sm font-medium text-sage-700 hover:text-sage-800 transition-colors">
              Confidentialité
            </a>
            <span className="text-pearl-300">•</span>
            <a href="#rgpd" className="text-sm font-medium text-sage-700 hover:text-sage-800 transition-colors">
              RGPD
            </a>
            <span className="text-pearl-300">•</span>
            <a href="#cookies" className="text-sm font-medium text-sage-700 hover:text-sage-800 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto prose prose-lg">
            {/* Mentions Légales */}
            <div id="mentions" className="mb-16 scroll-mt-32">
              <h2 className="heading-md text-pearl-900 mb-6">1. Mentions légales</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">Éditeur du site</h3>
                  <p className="text-pearl-700 leading-relaxed mb-2">
                    <strong>Raison sociale :</strong> mr.net
                  </p>
                  <p className="text-pearl-700 leading-relaxed mb-2">
                    <strong>Adresse :</strong> Bruxelles, Belgique
                  </p>
                  <p className="text-pearl-700 leading-relaxed mb-2">
                    <strong>Email :</strong> <a href="mailto:contact@mrnet.be" className="text-sage-700 hover:underline">contact@mrnet.be</a>
                  </p>
                  <p className="text-pearl-700 leading-relaxed mb-2">
                    <strong>Téléphone :</strong> <a href="tel:028443138" className="text-sage-700 hover:underline">02/844.31.38</a>
                  </p>
                  <p className="text-pearl-700 leading-relaxed">
                    <strong>Numéro d&apos;entreprise :</strong> [À compléter]
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">Directeur de publication</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    [Nom du directeur de publication]
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">Hébergement</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Site hébergé par [Nom de l&apos;hébergeur]<br />
                    [Adresse de l&apos;hébergeur]
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">Propriété intellectuelle</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    L&apos;ensemble de ce site relève de la législation belge et internationale sur le droit d&apos;auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
                  </p>
                  <p className="text-pearl-700 leading-relaxed mt-4">
                    La reproduction de tout ou partie de ce site sur un support électronique quel qu&apos;il soit est formellement interdite sauf autorisation expresse du directeur de publication.
                  </p>
                </div>
              </div>
            </div>

            {/* Politique de Confidentialité */}
            <div id="privacy" className="mb-16 scroll-mt-32">
              <h2 className="heading-md text-pearl-900 mb-6">2. Politique de confidentialité</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">2.1. Collecte des données</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    mr.net collecte des données personnelles uniquement lorsque vous :
                  </p>
                  <ul className="list-disc list-inside text-pearl-700 space-y-2 mt-3">
                    <li>Remplissez un formulaire de contact ou de devis</li>
                    <li>Vous inscrivez à notre newsletter</li>
                    <li>Nous contactez par email ou téléphone</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">2.2. Données collectées</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Les données personnelles que nous collectons peuvent inclure :
                  </p>
                  <ul className="list-disc list-inside text-pearl-700 space-y-2 mt-3">
                    <li>Nom et prénom</li>
                    <li>Adresse email</li>
                    <li>Numéro de téléphone</li>
                    <li>Nom de l&apos;entreprise</li>
                    <li>Informations relatives à votre demande de service</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">2.3. Utilisation des données</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vos données personnelles sont utilisées exclusivement pour :
                  </p>
                  <ul className="list-disc list-inside text-pearl-700 space-y-2 mt-3">
                    <li>Répondre à vos demandes de contact ou de devis</li>
                    <li>Vous fournir les services demandés</li>
                    <li>Vous envoyer notre newsletter (avec votre consentement)</li>
                    <li>Améliorer nos services</li>
                  </ul>
                  <p className="text-pearl-700 leading-relaxed mt-4">
                    <strong>Nous ne vendons ni ne louons vos données personnelles à des tiers.</strong>
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">2.4. Durée de conservation</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vos données personnelles sont conservées uniquement pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées :
                  </p>
                  <ul className="list-disc list-inside text-pearl-700 space-y-2 mt-3">
                    <li>Demandes de contact : 3 ans maximum</li>
                    <li>Relations commerciales actives : durée de la relation + 5 ans</li>
                    <li>Newsletter : jusqu&apos;à votre désinscription</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">2.5. Sécurité des données</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la destruction accidentelle ou illicite, la perte, l&apos;altération, la divulgation ou l&apos;accès non autorisé.
                  </p>
                </div>
              </div>
            </div>

            {/* RGPD */}
            <div id="rgpd" className="mb-16 scroll-mt-32">
              <h2 className="heading-md text-pearl-900 mb-6">3. Vos droits RGPD</h2>

              <div className="space-y-6">
                <p className="text-pearl-700 leading-relaxed">
                  Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants concernant vos données personnelles :
                </p>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">3.1. Droit d&apos;accès</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous avez le droit d&apos;obtenir la confirmation que des données vous concernant sont ou ne sont pas traitées et, lorsqu&apos;elles le sont, l&apos;accès auxdites données.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">3.2. Droit de rectification</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous avez le droit d&apos;obtenir la rectification des données inexactes vous concernant et de compléter des données incomplètes.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">3.3. Droit à l&apos;effacement</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous avez le droit d&apos;obtenir l&apos;effacement de vos données personnelles dans les cas prévus par le RGPD.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">3.4. Droit à la limitation du traitement</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous avez le droit d&apos;obtenir la limitation du traitement de vos données dans certaines circonstances.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">3.5. Droit à la portabilité</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous avez le droit de recevoir les données personnelles vous concernant dans un format structuré, couramment utilisé et lisible par machine.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">3.6. Droit d&apos;opposition</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous avez le droit de vous opposer à tout moment au traitement de vos données personnelles.
                  </p>
                </div>

                <div className="bg-sage-50 p-6 rounded-xl border border-sage-200">
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">Comment exercer vos droits ?</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Pour exercer ces droits, vous pouvez nous contacter :
                  </p>
                  <ul className="list-none text-pearl-700 space-y-2 mt-3">
                    <li>• Par email : <a href="mailto:contact@mrnet.be" className="text-sage-700 hover:underline">contact@mrnet.be</a></li>
                    <li>• Par téléphone : <a href="tel:028443138" className="text-sage-700 hover:underline">02/844.31.38</a></li>
                  </ul>
                  <p className="text-pearl-700 leading-relaxed mt-4">
                    Nous nous engageons à répondre à votre demande dans un délai d&apos;un mois maximum.
                  </p>
                </div>
              </div>
            </div>

            {/* Cookies */}
            <div id="cookies" className="mb-16 scroll-mt-32">
              <h2 className="heading-md text-pearl-900 mb-6">4. Politique de cookies</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">4.1. Qu&apos;est-ce qu&apos;un cookie ?</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Un cookie est un petit fichier texte déposé sur votre ordinateur lors de la visite d&apos;un site web. Il permet de conserver des informations sur votre navigation et de vous reconnaître lors de vos prochaines visites.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">4.2. Cookies utilisés sur notre site</h3>
                  <p className="text-pearl-700 leading-relaxed mb-3">
                    Notre site utilise les types de cookies suivants :
                  </p>

                  <div className="space-y-4">
                    <div className="bg-pearl-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-pearl-900 mb-2">Cookies essentiels</h4>
                      <p className="text-pearl-700 text-sm">
                        Ces cookies sont nécessaires au fonctionnement du site. Ils vous permettent de naviguer sur le site et d&apos;utiliser ses fonctionnalités.
                      </p>
                    </div>

                    <div className="bg-pearl-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-pearl-900 mb-2">Cookies de performance</h4>
                      <p className="text-pearl-700 text-sm">
                        Ces cookies nous permettent de recueillir des informations sur la façon dont les visiteurs utilisent notre site (pages visitées, temps passé, etc.).
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pearl-900 mb-3">4.3. Gestion des cookies</h3>
                  <p className="text-pearl-700 leading-relaxed">
                    Vous pouvez à tout moment choisir de désactiver les cookies via les paramètres de votre navigateur. Cependant, certaines fonctionnalités du site pourraient ne plus être disponibles.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-sage-50 p-8 rounded-2xl border border-sage-200">
              <h2 className="heading-md text-pearl-900 mb-4">
                Des questions ?
              </h2>
              <p className="text-pearl-700 leading-relaxed mb-6">
                Si vous avez des questions concernant nos mentions légales, notre politique de confidentialité ou vos droits RGPD, n&apos;hésitez pas à nous contacter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="mailto:contact@mrnet.be" className="btn-primary text-center">
                  Nous contacter
                </a>
                <a href="/contact" className="btn-secondary text-center">
                  Formulaire de contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
