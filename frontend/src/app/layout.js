import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'BacPrep - Preparation au Baccalaureat Mauritanien',
  description: 'Plateforme intelligente de preparation au baccalaureat mauritanien avec cours, exercices, annales et assistant IA.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
