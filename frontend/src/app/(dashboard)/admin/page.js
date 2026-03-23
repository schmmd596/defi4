'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import {
  FaUsers,
  FaBook,
  FaListOl,
  FaPencilAlt,
  FaFileAlt,
  FaArrowRight,
} from 'react-icons/fa';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/dashboard');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/admin/stats');
      setStats(data);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading || !user || user.role !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Utilisateurs',
      value: stats?.totalUsers ?? 0,
      icon: FaUsers,
      gradient: 'from-emerald-500 to-teal-600',
      shadowColor: 'shadow-emerald-200',
      link: '/admin/users',
    },
    {
      label: 'Cours Série C',
      value: stats?.totalCoursesSerieC ?? 0,
      icon: FaBook,
      gradient: 'from-emerald-500 to-teal-500',
      shadowColor: 'shadow-emerald-200',
      link: '/admin/courses?serie=C',
    },
    {
      label: 'Cours Série D',
      value: stats?.totalCoursesSerieD ?? 0,
      icon: FaBook,
      gradient: 'from-emerald-600 to-emerald-500',
      shadowColor: 'shadow-emerald-200',
      link: '/admin/courses?serie=D',
    },
    {
      label: 'Exercices QCM',
      value: stats?.totalExercisesQCM ?? 0,
      icon: FaListOl,
      gradient: 'from-teal-500 to-emerald-500',
      shadowColor: 'shadow-emerald-200',
      link: '/admin/exercises?type=qcm',
    },
    {
      label: 'Exercices Questions',
      value: stats?.totalExercisesStructured ?? 0,
      icon: FaPencilAlt,
      gradient: 'from-emerald-500 to-emerald-600',
      shadowColor: 'shadow-emerald-200',
      link: '/admin/exercises?type=structured',
    },
    {
      label: 'Total Annales',
      value: stats?.totalAnnales ?? 0,
      icon: FaFileAlt,
      gradient: 'from-teal-500 to-teal-600',
      shadowColor: 'shadow-emerald-200',
      link: '/admin/annales',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Administration</h1>
        <p className="text-gray-500 mt-1">Tableau de bord administrateur</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.link}>
              <Card hover className="p-5 group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-md ${card.shadowColor}`}>
                    <Icon className="text-xl text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                    <p className="text-sm text-gray-500">{card.label}</p>
                  </div>
                  <FaArrowRight className="text-gray-300 group-hover:text-emerald-500 transition-colors" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Quick Links */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Accès rapide</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { label: 'Gérer Cours Série C', href: '/admin/courses?serie=C', gradient: 'from-emerald-500 to-teal-500' },
            { label: 'Gérer Cours Série D', href: '/admin/courses?serie=D', gradient: 'from-emerald-600 to-emerald-500' },
            { label: 'Gérer Exercices QCM', href: '/admin/exercises?type=qcm', gradient: 'from-teal-500 to-emerald-500' },
            { label: 'Gérer Exercices Questions', href: '/admin/exercises?type=structured', gradient: 'from-emerald-500 to-emerald-600' },
            { label: 'Gérer Annales', href: '/admin/annales', gradient: 'from-teal-500 to-teal-600' },
            { label: 'Gérer Utilisateurs', href: '/admin/users', gradient: 'from-emerald-500 to-teal-600' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-xl bg-gradient-to-r ${item.gradient} text-white text-sm font-medium shadow-sm hover:shadow-md transition-shadow`}
            >
              <span>{item.label}</span>
              <FaArrowRight className="text-white/70" />
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
