import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WORLDS APART — Civilization Minecraft Server',
  description:
    'Enter Worlds Apart. A cinematic, political civilization experience where nations rise, treaties shatter, and history is forged by players. Apply for citizenship now.',
  keywords: ['Worlds Apart', 'Minecraft Civilization', 'SMP', 'Roleplay', 'Minecraft Server', 'Whitelist Application'],
  openGraph: {
    title: 'WORLDS APART — Civilization Minecraft Server',
    description: 'An interactive cinematic civilization experience. Apply for citizenship.',
    type: 'website',
    images: [
      {
        url: '/assets/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'Worlds Apart Civilization Logo',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#040406] text-slate-100 selection:bg-purple-600 selection:text-white">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
