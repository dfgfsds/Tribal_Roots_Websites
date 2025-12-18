// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Providers from './providers'; // <-- new client component
import Script from 'next/script';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Tribal Roots',
  description: 'Natural Hub, Made with love & care',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
         <head>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />
      </head>
      <body className={`${nunito.className} bg-background text-foreground`}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow ">{children}</main>
            <Footer />
              <FloatingWhatsApp />
          </div>
        </Providers>
      </body>
    </html>
  );
}
