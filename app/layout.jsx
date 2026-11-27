import localFont from 'next/font/local';
import Script from 'next/script';
import { LegalProvider } from '../src/components/LegalModal.jsx';
import './globals.css';

// Self-hosted variable fonts: no third-party font request on the critical path.
const inter = localFont({
  src: './fonts/inter-latin-var.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
  preload: true,
});

const manrope = localFont({
  src: './fonts/manrope-latin-var.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '200 800',
  preload: true,
});

export const metadata = {
  metadataBase: new URL('https://fels-wertburgai.com'),
  title: 'Fels Wertburg AI | AI Crypto Research Assistant for Australia',
  description:
    'Fels Wertburg AI helps Australians research cryptocurrency markets with AI-assisted scanning, charts, alerts and education.',
  icons: { icon: '/favicon.svg' },
  verification: {
    google: '3JK0KDVofpBe4kRwR--BP8sQBEdsvz9Bc4-or8PVgds',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#123B5D',
};

// WebSite + Organization structured data, carried on every route.
const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://fels-wertburgai.com/#website',
      url: 'https://fels-wertburgai.com/',
      name: 'Fels Wertburg AI',
      inLanguage: 'en-AU',
      description: 'An AI-assisted cryptocurrency research platform for Australians.',
      publisher: { '@id': 'https://fels-wertburgai.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://fels-wertburgai.com/#organization',
      name: 'Fels Wertburg AI',
      url: 'https://fels-wertburgai.com/',
      email: 'support@fels-wertburgai.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Sydney',
        addressRegion: 'NSW',
        addressCountry: 'AU',
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MB89CW6B"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <LegalProvider>{children}</LegalProvider>
      </body>
    </html>
  );
}
