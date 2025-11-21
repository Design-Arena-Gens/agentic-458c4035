import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '?? - Agentic App',
  description: 'A minimal Next.js app that greets in Chinese',
  icons: {
    icon: '/icon.svg'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}

