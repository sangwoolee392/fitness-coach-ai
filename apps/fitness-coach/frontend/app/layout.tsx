import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FitCoach AI - Your Personal Fitness Coach',
  description: 'Get personalized workout plans and nutrition advice from your AI-powered fitness coach',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
