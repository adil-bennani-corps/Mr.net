import React from 'react';
import Link from 'next/link';

interface CTAProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  variant?: 'sage' | 'dark';
}

export default function CTA({
  title = 'Prêt à transformer votre infrastructure IT ?',
  description = 'Contactez-nous dès aujourd\'hui pour un devis personnalisé et découvrez comment nous pouvons optimiser votre environnement informatique.',
  primaryButtonText = 'Demander un devis',
  primaryButtonHref = '/contact',
  secondaryButtonText,
  secondaryButtonHref,
  variant = 'sage',
}: CTAProps) {
  const bgClass = variant === 'sage' ? 'bg-sage-600' : 'bg-pearl-900';
  const accentClass = variant === 'sage' ? 'text-sage-200' : 'text-pearl-300';

  return (
    <section className={`${bgClass} py-20`}>
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-lg text-white mb-6">{title}</h2>
          <p className={`text-lg ${accentClass} mb-10 max-w-2xl mx-auto`}>
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryButtonHref}
              className="inline-flex items-center justify-center px-10 py-4 text-base font-medium text-sage-700 bg-white rounded-lg hover:bg-pearl-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {primaryButtonText}
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
            {secondaryButtonText && secondaryButtonHref && (
              <Link
                href={secondaryButtonHref}
                className="inline-flex items-center justify-center px-10 py-4 text-base font-medium text-white border-2 border-white rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Compact CTA for sidebars or smaller sections
export function CTACompact() {
  return (
    <div className="bg-sage-50 rounded-2xl p-8 border border-sage-100">
      <h3 className="heading-md text-sage-900 mb-4">
        Besoin d&apos;aide ?
      </h3>
      <p className="text-pearl-700 mb-6">
        Notre équipe est disponible pour répondre à toutes vos questions.
      </p>
      <Link
        href="/contact"
        className="btn-primary w-full text-center"
      >
        Nous contacter
      </Link>
    </div>
  );
}
