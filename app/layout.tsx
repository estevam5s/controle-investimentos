import './globals.css';
import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

const siteUrl = 'https://controledeinvestimentos.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Controle de Investimentos | Sua plataforma inteligente de patrimônio',
    template: '%s | Controle de Investimentos',
  },
  description:
    'Centralize carteiras, ações, FIIs, ETFs, renda fixa, criptomoedas e investimentos internacionais em uma única plataforma inteligente. Acompanhe patrimônio, dividendos, rentabilidade e tome decisões com IA.',
  keywords: [
    'controle de investimentos',
    'gestão de carteira',
    'patrimônio',
    'renda fixa',
    'ações',
    'FIIs',
    'ETFs',
    'criptomoedas',
    'dividendos',
    'dashboard financeiro',
    'inteligência artificial investimentos',
  ],
  authors: [{ name: 'Controle de Investimentos' }],
  creator: 'Controle de Investimentos',
  publisher: 'Controle de Investimentos',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Controle de Investimentos',
    title: 'Controle de Investimentos | Sua plataforma inteligente de patrimônio',
    description:
      'Centralize toda sua vida financeira em uma única plataforma inteligente. Patrimônio, dividendos, rentabilidade e análise com IA.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Controle de Investimentos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Controle de Investimentos | Plataforma inteligente de patrimônio',
    description:
      'Centralize carteiras, acompanhe patrimônio, dividendos e tome decisões com inteligência artificial.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
  category: 'finance',
};

export const viewport = {
  themeColor: '#0a0f0d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Controle de Investimentos',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description:
    'Plataforma inteligente para controle completo de investimentos: carteiras, patrimônio, dividendos, rentabilidade e análise com IA.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'BRL',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Controle de Investimentos',
    url: siteUrl,
  },
  featureList: [
    'Controle de carteiras',
    'Patrimônio consolidado',
    'Renda fixa, ações, FIIs, ETFs, criptomoedas',
    'Dividendos e proventos',
    'Acompanhamento de IR',
    'Inteligência artificial para análise',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
