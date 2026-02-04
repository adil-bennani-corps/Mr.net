'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    timeline: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const services = [
    'Création Web Professionnelle',
    'Dépannage Mac/PC',
    'Assistance à distance',
    'Installation & Configuration Réseau',
    'Maintenance Préventive',
    'Autre / Je ne sais pas',
  ];

  const timelines = [
    'Urgent (sous 48h)',
    'Rapide (cette semaine)',
    'Normal (sous 2 semaines)',
    'Flexible (pas de délai précis)',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    // In production, replace with actual API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Form data:', formData);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        timeline: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl text-pearl-900 mb-6">
              Contactez-nous
            </h1>
            <p className="text-xl text-pearl-700 leading-relaxed">
              Prêt à transformer votre infrastructure IT ? Parlons de votre projet.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="heading-md text-pearl-900 mb-6">
                Parlons de votre projet
              </h2>
              <p className="text-pearl-700 mb-8">
                Remplissez le formulaire et nous vous recontacterons dans les plus brefs délais pour discuter de vos besoins.
              </p>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-pearl-900 mb-1">Téléphone</h3>
                    <a href="tel:028443138" className="text-sage-700 hover:text-sage-800">
                      02/844.31.38
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-pearl-900 mb-1">Email</h3>
                    <a href="mailto:contact@mrnet.be" className="text-sage-700 hover:text-sage-800">
                      contact@mrnet.be
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-pearl-900 mb-1">Horaires</h3>
                    <p className="text-pearl-700">Lun-Sam, 9h-18h</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-pearl-900 mb-1">Zone d&apos;intervention</h3>
                    <p className="text-pearl-700">Bruxelles et environs</p>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-10 p-6 bg-sage-50 rounded-xl">
                <h3 className="font-semibold text-pearl-900 mb-4">Pourquoi nous choisir ?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-sage-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-pearl-700">Réponse sous 24h</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-sage-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-pearl-700">Devis gratuit et sans engagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-sage-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-pearl-700">Interventions rapides</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-sage-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-pearl-700">Tarifs transparents</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card">
                <h2 className="heading-md text-pearl-900 mb-8">
                  Demander un devis personnalisé
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-pearl-900 mb-2">
                      Nom complet <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all"
                      placeholder="Jean Dupont"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-pearl-900 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all"
                        placeholder="jean.dupont@exemple.be"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-pearl-900 mb-2">
                        Téléphone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all"
                        placeholder="02/XXX.XX.XX"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-pearl-900 mb-2">
                      Entreprise / Organisation
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all"
                      placeholder="Nom de votre entreprise (optionnel)"
                    />
                  </div>

                  {/* Service & Timeline */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-pearl-900 mb-2">
                        Type de service <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all"
                      >
                        <option value="">Sélectionnez un service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-pearl-900 mb-2">
                        Délai souhaité <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all"
                      >
                        <option value="">Sélectionnez un délai</option>
                        {timelines.map((timeline) => (
                          <option key={timeline} value={timeline}>
                            {timeline}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-pearl-900 mb-2">
                      Décrivez votre besoin <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-pearl-300 rounded-lg focus:ring-2 focus:ring-sage-600 focus:border-transparent transition-all resize-none"
                      placeholder="Décrivez votre projet ou problème en détail..."
                    />
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Envoi en cours...
                        </span>
                      ) : (
                        'Envoyer ma demande'
                      )}
                    </button>
                  </div>

                  {/* Status Messages */}
                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-green-800 text-sm">
                        ✓ Merci pour votre demande ! Nous vous recontacterons dans les plus brefs délais.
                      </p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-800 text-sm">
                        ✗ Une erreur s&apos;est produite. Veuillez réessayer ou nous contacter directement par téléphone.
                      </p>
                    </div>
                  )}

                  {/* Privacy Note */}
                  <p className="text-xs text-pearl-600">
                    En soumettant ce formulaire, vous acceptez que vos données soient utilisées pour traiter votre demande conformément à notre <a href="/legal#privacy" className="text-sage-700 hover:underline">politique de confidentialité</a>.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-pearl-50">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-lg text-pearl-900 text-center mb-12">
              Questions fréquentes
            </h2>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-pearl-900 mb-2">
                  Quels sont vos délais d&apos;intervention ?
                </h3>
                <p className="text-pearl-700">
                  Nous nous engageons à vous répondre sous 24h. Pour les urgences, nous proposons des interventions le jour même selon disponibilité.
                </p>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-pearl-900 mb-2">
                  Intervenez-vous uniquement à Bruxelles ?
                </h3>
                <p className="text-pearl-700">
                  Notre zone d&apos;intervention principale est Bruxelles et ses environs. Pour l&apos;assistance à distance, nous intervenons partout en Belgique.
                </p>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-pearl-900 mb-2">
                  Comment se passe un devis ?
                </h3>
                <p className="text-pearl-700">
                  Après réception de votre demande, nous vous contactons pour discuter de vos besoins. Nous vous envoyons ensuite un devis détaillé et transparent, sans engagement.
                </p>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-pearl-900 mb-2">
                  Proposez-vous des contrats de maintenance ?
                </h3>
                <p className="text-pearl-700">
                  Oui, nous proposons des forfaits de maintenance préventive adaptés à vos besoins. Contactez-nous pour en discuter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
