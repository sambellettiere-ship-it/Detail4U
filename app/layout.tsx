import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Detail4U | Auto Detailing in Tolono, IL',
  description: 'Premium car detailing services in Tolono, IL. We bring your vehicle back to life with professional interior and exterior detailing.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-neutral-950 text-neutral-100" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
