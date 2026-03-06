'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from './providers';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Pranit Rathkanthiwar - Full Stack Developer Portfolio" />
        <title>Pranit Rathkanthiwar - Portfolio</title>
      </head>
      <body>
        <ThemeProvider>
          <Navigation />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
