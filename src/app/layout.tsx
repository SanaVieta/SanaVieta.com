import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense, type ReactNode } from 'react';
import Footer from '@/app/components/Footer';
import Navigation from '@/app/components/Navigation';
import Providers from '@/app/providers';
import { cartHandlers } from '@/lib/cart-handlers';
import { getProductData } from '@/lib/product';
import { scriptsI18n, shop } from '@/lib/shop';
import { getStorefrontClient } from '@/lib/storefront';
import '@/styles/index.css';

const description =
  'SanaLymph™ by SanaVieta – a premium natural supplement combining micronized Diosmin, Bromelain, Horse Chestnut, and Gotu Kola for lymphatic drainage, circulation support, and leg comfort. 180-day money-back guarantee. Free shipping.';
const socialTitle = 'SanaLymph™ – Lymphatic & Vascular Support | SanaVieta';
const socialDescription =
  'Premium lymphatic and vascular support formula with micronized Diosmin, enteric-coated Bromelain, and traditional botanicals. 180-day guarantee. Free shipping.';

export const metadata: Metadata = {
  metadataBase: new URL('https://sanavieta.com'),
  title: 'SanaVieta | SanaLymph™ – Lymphatic & Vascular Support Supplement',
  description,
  keywords:
    'lymphatic support supplement, vascular support, leg swelling relief, diosmin supplement, bromelain supplement, horse chestnut, circulation supplement, SanaLymph, SanaVieta, natural wellness',
  authors: [{ name: 'SanaVieta' }],
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.png' },
  openGraph: {
    type: 'website',
    siteName: 'SanaVieta',
    title: socialTitle,
    description: socialDescription,
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: socialTitle,
    description: socialDescription,
    images: ['/og-image.png'],
  },
};

async function AppShell({ children }: { children: ReactNode }) {
  await connection();
  const cartData = getStorefrontClient().then((storefrontClient) =>
    cartHandlers.get({ storefrontClient }).then(({ data }) => data),
  );
  const product = await getProductData();

  return (
    <Providers cartData={cartData} product={product} shop={shop} i18n={scriptsI18n}>
      <Navigation />
      {children}
      <Footer />
    </Providers>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gradient-to-b from-white to-[#F1F8F1]">
          <Suspense fallback={null}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </div>
      </body>
    </html>
  );
}
