import type { Metadata } from 'next';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { CustomCursor } from '@/components/cursor/CustomCursor';

export const metadata: Metadata = {
  metadataBase: new URL('https://chathuka.dev'),
  title: 'Chathuka Pehesara — Beyond the Digital Frontier',
  description:
    'Award-winning cinematic interactive portfolio of Chathuka Pehesara. Cognitive AI systems engineer, full-stack developer, and AI cinematic video creator.',
  keywords: [
    'Chathuka Pehesara',
    'Full-Stack Developer',
    'AI Developer',
    'AI Cinematic Video Creator',
    'SLIIT AI',
    'Three.js Portfolio',
    'Next.js Portfolio',
  ],
  authors: [{ name: 'Chathuka Pehesara' }],
  creator: 'Chathuka Pehesara',
  openGraph: {
    title: 'Chathuka Pehesara — Beyond the Digital Frontier',
    description:
      'I build intelligent systems and craft cinematic worlds with AI. Explore interactive 3D worlds, neural classifiers, and cinema showcases.',
    url: 'https://chathuka.dev',
    siteName: 'Chathuka Pehesara Portfolio',
    images: [
      {
        url: '/assets/profile_preview.jpg',
        width: 1200,
        height: 630,
        alt: 'Chathuka Pehesara Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chathuka Pehesara — Beyond the Digital Frontier',
    description:
      'I build intelligent systems and craft cinematic worlds with AI.',
    images: ['/assets/profile_preview.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-midnight-900 text-ivory-200 antialiased selection:bg-teal-accent/25 selection:text-ivory-50 font-sans">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
