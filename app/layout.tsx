import type { Metadata, Viewport } from 'next';
import { Dancing_Script, Geist, Instrument_Sans } from 'next/font/google';
import { Footer } from '@/components/Footer';
import { ShopClient } from '@/components/ShopClient';
import { TopBar } from '@/components/TopBar';
import { SEO, SITE } from '@/content/site';
import './globals.css';

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' });
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
// Dancing Script is only for short notes, so it is not preloaded.
const dancing = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing', display: 'swap', preload: false, weight: ['500'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SEO.home.title, template: '%s' },
  description: SEO.home.description,
  applicationName: SITE.shop,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: ['Tam Mai', 'Tam Mai product manager', 'Tam Mai USF', 'Tam Mai portfolio', 'product analyst portfolio USF', 'product manager portfolio'],
  openGraph: {
    type: 'website',
    siteName: SITE.shop,
    locale: 'en_US',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: "Tam's Souvenir Shop, the portfolio of Tam Mai" }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#fbf7ea',
  width: 'device-width',
  initialScale: 1,
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: 'Product Manager and Product Analyst',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of South Florida' },
  knowsAbout: ['Product management', 'Product analytics', 'AI agents', 'SQL', 'Power BI'],
  sameAs: [SITE.linkedin, SITE.github],
};

// Runs before paint: marks JS as on (so objects can wait to settle in), and plays the
// hero drawing only once per visit.
const boot = `try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('tam-hero-seen'))d.setAttribute('data-hero-seen','');sessionStorage.setItem('tam-hero-seen','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${geist.variable} ${dancing.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
        <ShopClient />
      </body>
    </html>
  );
}
