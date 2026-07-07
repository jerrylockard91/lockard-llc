import './globals.css';

import type { Metadata } from 'next';
import { Inter, Manrope, IBM_Plex_Mono } from 'next/font/google';

import { cn } from './chat-ui/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'dvoGPT',
  description: 'An intelligent AI workspace for browser automation, workflows, and live reasoning.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.variable, manrope.variable, ibmPlexMono.variable, 'min-h-screen bg-background text-foreground antialiased')}>
        {children}
      </body>
    </html>
  );
}
