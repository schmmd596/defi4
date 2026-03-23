'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Spinner from '@/components/ui/Spinner';
import { SUBJECTS, DIFFICULTY_LABELS } from '@/lib/constants';
import { FaPencilAlt, FaFilter, FaCheckCircle, FaArrowRight } from 'react-icons/fa';

export default function ExercisesPage() {
  const { user } = useAuth();
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subject, setSubject] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [type, setType] = useState('');
  const [courseId, setCourseId] = useState('');
  const [courses, setCourses] = useState([]);
  const [solvedIds, setSolvedIds] = useState(new Set());

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data } = await api.get('/progress/history');
        const history = Array.isArray(data) ? data : data.history || [];
        const ids = new Set(history.map((p) => p.exerciseId?._id || p.exerciseId));
        setSolvedIds(ids);
      } catch {
        setSolvedIds(new Set());
      }
    };
    fetchProgress();
    const fetchCourses = async () => {
      try {
        const { data } = await api.get('/courses');
        setCourses(Array.isArray(data) ? data : data.courses || []);
      } catch {
        setCourses([]);
      }
    };
    fetchCourses();
  }, []);

  useEffect(() => {
    const fetchExercises = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (subject) params.append('subject', subject);
        if (difficulty) params.append('difficulty', difficulty);
        if (type) params.append('type', type);
        if (courseId) params.append('courseId', courseId);
        if (user?.serie) params.append('serie', user.serie);
        const { data } = await api.get(`/exercises?${params.toString()}`);
        setExercises(Array.isArray(data) ? data : data.exercises || []);
      } catch {
        setExercises([]);
      } finally {
        setLoading(false);
      }
    };
    fetchExercises();
  }, [subject, difficulty, type, courseId]);

  const difficultyStyles = {
    facile: 'bg-emerald-50 text-emerald-700 border border-emerald-200/50',
    moyen: 'bg-amber-50 text-amber-700 border border-amber-200/50',
    difficile: 'bg-red-50 text-red-700 border border-red-200/50',
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Exercices</h1>
        <p className="text-sm text-gray-500 mt-1">Entraine-toi avec des exercices corriges.</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-2 text-gray-400">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <FaFilter className="text-xs text-emerald-600" />
            </div>
            <span className="text-xs font-semibold text-gray-600">Filtrer</span>
          </div>
          <div className="flex flex-wrap gap-2.5 flex-1">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none bg-gray-50/50 hover:bg-white text-gray-700 transition-all duration-300"
            >
              <option value="">Toutes les matieres</option>
              {Object.entries(SUBJECTS).map(([key, s]) => (
                <option key={key} value={key}>{s.name}</option>
              ))}
            </select>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none bg-gray-50/50 hover:bg-white text-gray-700 transition-all duration-300"
            >
              <option value="">Toute difficulte</option>
              <option value="facile">Facile</option>
              <option value="moyen">Moyen</option>
              <option value="difficile">Difficile</option>
            </select>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none bg-gray-50/50 hover:bg-white text-gray-700 transition-all duration-300"
            >
              <option value="">Tous les types</option>
              <option value="qcm">QCM</option>
              <option value="direct">Reponse directe</option>
              <option value="redige">Redige</option>
            </select>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 outline-none bg-gray-50/50 hover:bg-white text-gray-700 transition-all duration-300"
            >
              <option value="">Tous les chapitres</option>
              {courses
                .filter((c) => !subject || c.subject === subject)
                .sort((a, b) => a.subject.localeCompare(b.subject) || a.chapter - b.chapter)
                .map((c) => (
                  <option key={c._id} value={c._id}>
                    {SUBJECTS[c.subject]?.name || c.subject} - Chap. {c.chapter}: {c.title}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {/* Exercises Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      ) : exercises.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
            <FaPencilAlt className="text-2xl text-gray-300" />
          </div>
          <h3 className="text-base font-semibold text-gray-700 mb-2">Aucun exercice trouve</h3>
          <p className="text-xs text-gray-400">Essaie de modifier les filtres pour voir plus d&apos;exercices.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {exercises.map((exercise, i) => {
            const subjectInfo = SUBJECTS[exercise.subject];
            const diffInfo = DIFFICULTY_LABELS[exercise.difficulty];
            const isSolved = solvedIds.has(exercise._id);
            return (
              <Link key={exercise._id} href={`/exercises/${exercise._id}`}>
                <div className={`animate-fade-in stagger-${Math.min(i + 1, 6)} bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 p-5 h-full flex flex-col relative group`}>
                  {isSolved && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                      <FaCheckCircle className="text-emerald-500 text-[10px]" />
                      Resolu
                    </span>
                  )}
                  <div className="flex items-center gap-2 mb-3">
                    {subjectInfo && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${subjectInfo.badge}`}>
                        {subjectInfo.name}
                      </span>
                    )}
                    {diffInfo && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${difficultyStyles[exercise.difficulty] || diffInfo.color}`}>
                        {diffInfo.label}
                      </span>
                    )}
                  </div>
                  {exercise.courseId && (
                    <p className="text-[10px] text-gray-400 mb-1.5 font-medium">
                      Chap. {exercise.courseId.chapter} - {exercise.courseId.title}
                    </p>
                  )}
                  <p className="text-sm text-gray-800 font-medium flex-1 line-clamp-3 mb-4 leading-relaxed">
                    {exercise.question}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="capitalize text-gray-400 font-medium">{exercise.type || 'Exercice'}</span>
                    <span className="text-emerald-600 font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                      Resoudre <FaArrowRight className="text-[10px]" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
