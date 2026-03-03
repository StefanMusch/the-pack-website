import type { Metadata } from 'next';
import { playfair, dmSans, sourceSans } from '@/lib/fonts';
import { siteMetadata } from '@/lib/metadata';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import '@/styles/globals.css';

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${sourceSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-text">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
