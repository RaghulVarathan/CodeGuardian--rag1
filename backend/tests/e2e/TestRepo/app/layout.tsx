import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DevFolio — Senior Frontend Engineer & 3D Web Specialist',
  description:
    'Premium interactive portfolio showcasing 3D web experiences, high-performance applications, and immersive UI engineering.',
  keywords: ['frontend engineer', '3D web', 'Three.js', 'React', 'WebGL', 'portfolio'],
  authors: [{ name: 'DevFolio' }],
  openGraph: {
    title: 'DevFolio — Senior Frontend Engineer',
    description: 'Premium interactive 3D portfolio',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#030712',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
