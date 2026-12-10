import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Inter,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { SiteShell } from '@/components/SiteShell';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-display',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Villa Rio Boutique Hotel — Private Luxury in Senchi, Akosombo',
  description:
    'Villa Rio Boutique Hotel — a private, serene retreat in Senchi, Akosombo, Ghana. Ensuite rooms and suites, gastronomic meals, and event spaces for up to 500 guests.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PPG2TBB4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
