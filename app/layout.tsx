import '@coinbase/onchainkit/styles.css';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from './providers';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'ICO Flow',
  description: 'Your streamlined gateway to ICO token access and insights',
  other: {
    'fc:frame': JSON.stringify({
      version: 'next',
      imageUrl: '/hero.png',
      button: {
        title: 'Launch ICO Flow',
        action: {
          type: 'launch_frame',
          name: 'ICO Flow',
          url: process.env.NEXT_PUBLIC_URL,
          splashImageUrl: '/splash.png',
          splashBackgroundColor: '#2A2D3A',
        },
      },
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
