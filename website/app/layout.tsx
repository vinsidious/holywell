import type { Metadata } from 'next';
import { Inter, IBM_Plex_Mono } from 'next/font/google';

import { Nav } from './components/nav';
import { Footer } from './components/footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const BASE_PATH = '/sqlriver';
const SITE_URL = 'https://vinsidious.github.io/sqlriver/';
const OG_IMAGE = `${SITE_URL}og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'sqlriver — SQL Formatter',
  description:
    'Zero-config SQL formatter with river alignment. Format SQL in your browser.',
  manifest: `${BASE_PATH}/site.webmanifest`,
  icons: {
    icon: [
      { url: `${BASE_PATH}/icon.svg`, type: 'image/svg+xml' },
      { url: `${BASE_PATH}/favicon-32x32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${BASE_PATH}/favicon-16x16.png`, sizes: '16x16', type: 'image/png' },
      { url: `${BASE_PATH}/favicon.ico`, sizes: 'any' },
    ],
    apple: [
      { url: `${BASE_PATH}/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'sqlriver — SQL Formatter',
    description:
      'Zero-config SQL formatter with river alignment. Format SQL in your browser.',
    type: 'website',
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'sqlriver — Zero-config SQL formatter with river alignment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'sqlriver — SQL Formatter',
    description:
      'Zero-config SQL formatter with river alignment. Format SQL in your browser.',
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
