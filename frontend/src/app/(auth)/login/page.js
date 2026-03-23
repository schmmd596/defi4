'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { FaEnvelope, FaLock, FaPlay, FaArrowRight } from 'react-icons/fa';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion. Verifiez vos identifiants.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemo = () => {
    setEmail('demo@bacprep.mr');
    setPassword('demo');
  };

  return (
    <div className="w-full max-w-md">
      {/* Logo & Header */}
      <div className="text-center mb-6">
        <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-lg">
            <span className="text-white font-bold text-base">B</span>
          </div>
          <span className="text-2xl font-bold text-white">BacPrep</span>
        </Link>
        <p className="text-sm text-white/60">Connecte-toi pour continuer</p>
      </div>

      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/10 p-7 border border-white/50">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-2.5 rounded-xl mb-5 text-xs border border-red-100 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Adresse email
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none transition-all duration-300 text-sm text-gray-900 bg-gray-50/50 hover:bg-white"
                placeholder="ton.email@exemple.mr"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Mot de passe
            </label>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none transition-all duration-300 text-sm text-gray-900 bg-gray-50/50 hover:bg-white"
                placeholder="Ton mot de passe"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm
                       hover:from-emerald-700 hover:to-teal-700 transition-all duration-300
                       focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
                       shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Se connecter
                <FaArrowRight className="text-xs" />
              </>
            )}
          </button>
        </form>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-3 bg-white text-gray-400">ou</span>
          </div>
        </div>

        <button
          onClick={handleDemo}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border border-amber-200/60 px-5 py-2.5 rounded-xl font-semibold text-sm hover:from-amber-100 hover:to-orange-100 transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <FaPlay className="text-xs" />
          Mode Demo
        </button>

        <p className="text-center text-gray-500 text-xs mt-5">
          Pas encore de compte ?{' '}
          <Link href="/register" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
            S&apos;inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
