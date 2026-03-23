'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { SUBJECTS } from '@/lib/constants';
import { FaUser, FaEnvelope, FaGraduationCap, FaTrophy, FaBook, FaPencilAlt, FaFire } from 'react-icons/fa';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';

export default function ProfilePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, historyRes] = await Promise.allSettled([
          api.get('/progress/stats'),
          api.get('/progress/history'),
        ]);
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
        if (historyRes.status === 'fulfilled') {
          const h = historyRes.value.data;
          setHistory(Array.isArray(h) ? h : h.history || []);
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const radarData = Object.entries(SUBJECTS).map(([key, subject]) => ({
    subject: subject.name,
    score: stats?.subjectScores?.[key] || stats?.scoresBySubject?.[key] || 0,
    fullMark: 100,
  }));

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* User Info */}
      <Card className="p-8">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-3xl">{initials}</span>
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold text-gray-900">{user?.name || 'Eleve'}</h1>
            <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 text-gray-500">
              <span className="flex items-center gap-1.5 text-sm">
                <FaEnvelope className="text-gray-400" />
                {user?.email}
              </span>
              <span className="hidden sm:block text-gray-300">|</span>
              <span className="flex items-center gap-1.5 text-sm">
                <FaGraduationCap className="text-gray-400" />
                Serie {user?.serie || 'C'}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats & Radar Chart */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Stats */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Statistiques</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: FaBook,
                label: 'Cours suivis',
                value: stats?.coursesCompleted || 0,
                color: 'bg-blue-50 text-blue-600',
              },
              {
                icon: FaPencilAlt,
                label: 'Exercices faits',
                value: stats?.exercisesCompleted || 0,
                color: 'bg-purple-50 text-purple-600',
              },
              {
                icon: FaTrophy,
                label: 'Score moyen',
                value: `${stats?.averageScore || 0}%`,
                color: 'bg-emerald-50 text-emerald-600',
              },
              {
                icon: FaFire,
                label: 'Jours de suite',
                value: stats?.streak || 0,
                color: 'bg-orange-50 text-orange-600',
              },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="p-4 rounded-xl bg-gray-50">
                  <div className={`w-10 h-10 rounded-lg ${stat.color.split(' ')[0]} flex items-center justify-center mb-3`}>
                    <Icon className={stat.color.split(' ')[1]} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Radar Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Score par matiere</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: '#9ca3af', fontSize: 10 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#059669"
                  fill="#059669"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Exercise History */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Historique des exercices</h2>
        {history.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <FaPencilAlt className="text-3xl mx-auto mb-3 text-gray-300" />
            <p>Aucun exercice complete pour le moment.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Exercice</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Matiere</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Resultat</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 20).map((item, i) => {
                  const subjectInfo = SUBJECTS[item.subject];
                  return (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900 max-w-xs truncate">
                        {item.question || item.exerciseTitle || `Exercice ${i + 1}`}
                      </td>
                      <td className="py-3 px-4">
                        {subjectInfo && (
                          <span className={`text-xs px-2 py-0.5 rounded-full ${subjectInfo.badge}`}>
                            {subjectInfo.name}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                            item.correct
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {item.correct ? 'Correct' : 'Incorrect'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-400">
                        {item.date ? new Date(item.date).toLocaleDateString('fr-FR') : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
