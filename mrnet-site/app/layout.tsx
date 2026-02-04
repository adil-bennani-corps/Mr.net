import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'mr.net - Votre partenaire IT de confiance à Bruxelles',
    template: '%s | mr.net'
  },
  description: 'Solutions informatiques professionnelles à Bruxelles. Dépannage, assistance à distance, installation réseau et création web pour entreprises et professionnels.',
  keywords: ['IT support Bruxelles', 'dépannage informatique', 'assistance IT', 'création web', 'infrastructure réseau', 'maintenance informatique', 'services IT professionnels'],
  authors: [{ name: 'mr.net' }],
  openGraph: {
    type: 'website',
    locale: 'fr_BE',
    url: 'https://mrnet.be',
    siteName: 'mr.net',
    title: 'mr.net - Votre partenaire IT de confiance à Bruxelles',
    description: 'Solutions informatiques professionnelles à Bruxelles. Dépannage, assistance à distance, installation réseau et création web.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'mr.net - Votre partenaire IT de confiance à Bruxelles',
    description: 'Solutions informatiques professionnelles à Bruxelles',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
