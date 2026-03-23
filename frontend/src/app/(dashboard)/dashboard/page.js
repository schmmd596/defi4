'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Spinner from '@/components/ui/Spinner';
import { FaBook, FaPencilAlt, FaRobot, FaChartLine, FaFire, FaTrophy, FaArrowRight, FaCalculator, FaAtom, FaLeaf, FaClock, FaStar } from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/progress/stats');
        setStats(data);
      } catch {
        setStats({
          coursesCompleted: 0,
          exercisesCompleted: 0,
          averageScore: 0,
          streak: 0,
          recentScores: [],
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Cours suivis',
      value: stats?.coursesCompleted || 0,
      icon: FaBook,
      gradient: 'from-emerald-500 to-teal-600',
      bgLight: 'bg-emerald-50',
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-500',
    },
    {
      title: 'Exercices completes',
      value: stats?.exercisesCompleted || 0,
      icon: FaPencilAlt,
      gradient: 'from-emerald-600 to-emerald-700',
      bgLight: 'bg-emerald-50',
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Score moyen',
      value: `${stats?.averageScore || 0}%`,
      icon: FaTrophy,
      gradient: 'from-teal-500 to-emerald-600',
      bgLight: 'bg-teal-50',
      iconBg: 'bg-teal-500/10',
      iconColor: 'text-teal-500',
    },
    {
      title: 'Jours actifs',
      value: stats?.streak || 0,
      icon: FaFire,
      gradient: 'from-emerald-400 to-teal-500',
      bgLight: 'bg-emerald-50',
      iconBg: 'bg-emerald-400/10',
      iconColor: 'text-emerald-400',
    },
  ];

  const chartData = stats?.recentScores?.length
    ? stats.recentScores.map((s, i) => ({ name: `J-${stats.recentScores.length - i}`, score: s }))
    : [
        { name: 'Lun', score: 0 },
        { name: 'Mar', score: 0 },
        { name: 'Mer', score: 0 },
        { name: 'Jeu', score: 0 },
        { name: 'Ven', score: 0 },
      ];

  const subjectCards = [
    {
      name: 'Mathematiques',
      icon: FaCalculator,
      gradient: 'from-emerald-500 to-teal-600',
      progress: 35,
      href: '/courses/maths',
    },
    {
      name: 'Physique',
      icon: FaAtom,
      gradient: 'from-teal-500 to-emerald-600',
      progress: 22,
      href: '/courses/physique',
    },
    {
      name: 'Sciences Naturelles',
      icon: FaLeaf,
      gradient: 'from-emerald-600 to-teal-500',
      progress: 18,
      href: '/courses/sciences-naturelles',
    },
  ];

  const recentActivities = [
    { text: 'Exercice de maths complete', time: 'Il y a 2h', icon: FaPencilAlt, color: 'text-emerald-500' },
    { text: 'Cours de physique consulte', time: 'Il y a 5h', icon: FaBook, color: 'text-teal-500' },
    { text: 'Score de 85% en sciences', time: 'Hier', icon: FaStar, color: 'text-emerald-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 p-6 md:p-8 text-white shadow-xl shadow-emerald-200/40 animate-fade-in">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 right-24 w-40 h-40 bg-white/5 rounded-full translate-y-1/2" />
        <div className="absolute top-1/2 right-10 w-20 h-20 bg-white/5 rounded-full -translate-y-1/2 animate-float" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span>
            Serie {user?.serie || 'C'}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Bienvenue, {user?.name?.split(' ')[0] || 'Eleve'} !
          </h1>
          <p className="text-white/80 text-sm md:text-base max-w-xl">
            Continue tes revisions pour etre pret le jour J. Chaque effort te rapproche de la reussite.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className={`animate-fade-in stagger-${i + 1} relative overflow-hidden bg-white rounded-2xl border border-gray-100 p-4 md:p-5 shadow-sm hover:shadow-md transition-all duration-300 group`}
            >
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500`} />
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center mb-3`}>
                  <Icon className={`text-base ${stat.iconColor}`} />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart and Actions */}
      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        {/* Progress Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                <FaChartLine className="text-emerald-600 text-xs" />
              </div>
              Progression
            </h2>
            <span className="text-xs text-gray-400 font-medium">7 derniers jours</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#059669"
                  strokeWidth={2.5}
                  fill="url(#scoreGradient)"
                  dot={{ fill: '#059669', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: '#059669', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Actions rapides</h2>
          <div className="space-y-2.5">
            <Link
              href="/courses"
              className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 group border border-emerald-100/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <FaBook className="text-emerald-600 text-sm" />
                </div>
                <span className="font-medium text-sm text-gray-800">Continuer les cours</span>
              </div>
              <FaArrowRight className="text-emerald-500 text-xs group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/exercises"
              className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-50 hover:from-emerald-100 hover:to-emerald-100 transition-all duration-300 group border border-emerald-100/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <FaPencilAlt className="text-emerald-600 text-sm" />
                </div>
                <span className="font-medium text-sm text-gray-800">Faire des exercices</span>
              </div>
              <FaArrowRight className="text-emerald-500 text-xs group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/assistant"
              className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-teal-50 to-emerald-50 hover:from-teal-100 hover:to-emerald-100 transition-all duration-300 group border border-emerald-100/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <FaRobot className="text-emerald-600 text-sm" />
                </div>
                <span className="font-medium text-sm text-gray-800">Parler a l&apos;assistant</span>
              </div>
              <FaArrowRight className="text-emerald-500 text-xs group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/revision"
              className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 group border border-emerald-100/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <FaClock className="text-emerald-600 text-sm" />
                </div>
                <span className="font-medium text-sm text-gray-800">Planning de revision</span>
              </div>
              <FaArrowRight className="text-emerald-500 text-xs group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>

      {/* Subjects and Activity */}
      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        {/* Subject Cards */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Matieres</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {subjectCards.map((subject, i) => {
              const Icon = subject.icon;
              return (
                <Link key={i} href={subject.href}>
                  <div className={`animate-fade-in stagger-${i + 1} relative overflow-hidden rounded-2xl bg-gradient-to-br ${subject.gradient} p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.03] group`}>
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <Icon className="text-2xl mb-3 text-white/90 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-sm font-bold mb-2">{subject.name}</h3>
                    <div className="w-full bg-white/20 rounded-full h-1.5 mb-1">
                      <div className="bg-white rounded-full h-1.5 transition-all duration-500" style={{ width: `${subject.progress}%` }} />
                    </div>
                    <p className="text-xs text-white/80">{subject.progress}% complete</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Activite recente</h2>
          <div className="space-y-3">
            {recentActivities.map((activity, i) => {
              const Icon = activity.icon;
              return (
                <div key={i} className={`animate-fade-in stagger-${i + 1} flex items-start gap-3 p-2`}>
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                    <Icon className={`text-xs ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 truncate">{activity.text}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
