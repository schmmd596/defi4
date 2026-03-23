'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { SUBJECTS } from '@/lib/constants';
import { FaFileAlt, FaFilter, FaArrowRight, FaFilePdf } from 'react-icons/fa';

export default function AnnalesPage() {
  const { user } = useAuth();
  const [annales, setAnnales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subject, setSubject] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    const fetchAnnales = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (subject) params.append('subject', subject);
        if (year) params.append('year', year);
        if (user?.serie) params.append('serie', user.serie);
        const { data } = await api.get(`/annales?${params.toString()}`);
        setAnnales(Array.isArray(data) ? data : data.annales || []);
      } catch {
        setAnnales([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAnnales();
  }, [subject, year]);

  const years = Array.from({ length: 10 }, (_, i) => 2024 - i);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Annales du Bac</h1>
        <p className="text-gray-500 mt-2">Entraine-toi avec les sujets des annees precedentes.</p>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-2 text-gray-500">
            <FaFilter className="text-sm" />
            <span className="text-sm font-medium">Filtrer :</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white text-gray-700"
            >
              <option value="">Toutes les matieres</option>
              {Object.entries(SUBJECTS).map(([key, s]) => (
                <option key={key} value={key}>{s.name}</option>
              ))}
            </select>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white text-gray-700"
            >
              <option value="">Toutes les annees</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Annales Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      ) : annales.length === 0 ? (
        <Card className="p-12 text-center">
          <FaFileAlt className="text-4xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucune annale trouvee</h3>
          <p className="text-gray-400">Modifie les filtres ou reviens plus tard.</p>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {annales.map((annale) => {
            const subjectInfo = SUBJECTS[annale.subject];
            const exerciseCount = annale.exercises?.length || 0;
            const hasFile = annale.annaleFile && annale.annaleFile.length > 0;
            return (
              <Link key={annale._id} href={`/annales/${annale._id}`}>
                <Card hover className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-gray-200">{annale.year}</span>
                    {subjectInfo && (
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${subjectInfo.badge}`}>
                        {subjectInfo.name}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Bac {annale.year} - {annale.session || 'Session normale'}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Serie {annale.serie || 'C/D'} {subjectInfo ? `- ${subjectInfo.name}` : ''}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {exerciseCount > 0 && (
                        <span className="text-sm text-gray-400">
                          {exerciseCount} exercice{exerciseCount !== 1 ? 's' : ''}
                        </span>
                      )}
                      {hasFile && (
                        <span className="flex items-center gap-1 text-xs text-emerald-500">
                          <FaFilePdf className="text-xs" /> PDF
                        </span>
                      )}
                      {!exerciseCount && !hasFile && (
                        <span className="text-sm text-gray-400">Vide</span>
                      )}
                    </div>
                    <span className="text-primary-600 font-medium text-sm flex items-center gap-1">
                      Voir <FaArrowRight className="text-xs" />
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
