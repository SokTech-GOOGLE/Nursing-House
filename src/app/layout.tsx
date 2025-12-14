import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import { AuthProvider } from './hooks/useAuth';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-poppins' });

export const metadata: Metadata = {
  title: 'Nursing House',
  description: 'A comprehensive learning platform for nursing students, created by Akin S. Sokpah.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-inter bg-gray-50 text-gray-900`}>
        <AuthProvider>
          <Header />
          <main className="container mx-auto p-8">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
