'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { SUBJECTS } from '@/lib/constants';
import { FaCalculator, FaAtom, FaLeaf, FaArrowLeft, FaArrowRight, FaBookOpen } from 'react-icons/fa';

const subjectIcons = {
  maths: FaCalculator,
  physique: FaAtom,
  'sciences-naturelles': FaLeaf,
};

export default function SubjectCoursesPage() {
  const { subject } = useParams();
  const { user } = useAuth();
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const subjectInfo = SUBJECTS[subject];
  const Icon = subjectIcons[subject] || FaBookOpen;

  useEffect(() => {
    const fetchChapters = async () => {
      try {
        const params = new URLSearchParams({ subject });
        if (user?.serie) params.append('serie', user.serie);
        const { data } = await api.get(`/courses?${params.toString()}`);
        setChapters(Array.isArray(data) ? data : data.courses || []);
      } catch {
        setChapters([]);
      } finally {
        setLoading(false);
      }
    };
    fetchChapters();
  }, [subject, user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4 transition-colors"
        >
          <FaArrowLeft className="text-sm" />
          Retour aux matieres
        </Link>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl ${subjectInfo?.bg || 'bg-gray-100'} flex items-center justify-center`}>
            <Icon className={`text-2xl ${subjectInfo?.text || 'text-gray-600'}`} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {subjectInfo?.name || subject}
            </h1>
            <p className="text-gray-500">{chapters.length} chapitre{chapters.length !== 1 ? 's' : ''} disponible{chapters.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      {/* Chapters List */}
      {chapters.length === 0 ? (
        <Card className="p-12 text-center">
          <FaBookOpen className="text-4xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucun cours disponible</h3>
          <p className="text-gray-400">Les cours pour cette matiere seront bientot ajoutes.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {chapters.map((chapter, index) => (
            <Link key={chapter._id || index} href={`/courses/${subject}/${chapter._id}`}>
              <Card hover className="p-6 flex items-center justify-between group mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${subjectInfo?.bg || 'bg-gray-100'} flex items-center justify-center font-bold ${subjectInfo?.text || 'text-gray-600'}`}>
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {chapter.title}
                    </h3>
                    {chapter.summary && (
                      <p className="text-gray-500 text-sm mt-1 line-clamp-1">{chapter.summary}</p>
                    )}
                  </div>
                </div>
                <FaArrowRight className="text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
