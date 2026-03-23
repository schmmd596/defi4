'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import Modal from '@/components/ui/Modal';
import { SUBJECTS } from '@/lib/constants';
import { DIFFICULTY_LABELS } from '@/lib/constants';
import { FaArrowLeft, FaLightbulb, FaRobot, FaTimes, FaExpand, FaExternalLinkAlt, FaFilePdf, FaPencilAlt, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

export default function ChapterDetailPage() {
  const { subject, chapterId } = useParams();
  const [chapter, setChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exercises, setExercises] = useState([]);

  // AI Explain state
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const subjectInfo = SUBJECTS[subject];

  useEffect(() => {
    const fetchChapter = async () => {
      try {
        const { data } = await api.get(`/courses/${chapterId}`);
        setChapter(data.course || data);
      } catch {
        setChapter(null);
      } finally {
        setLoading(false);
      }
    };
    fetchChapter();
    const fetchExercises = async () => {
      try {
        const { data } = await api.get(`/exercises?courseId=${chapterId}`);
        setExercises(Array.isArray(data) ? data : data.exercises || []);
      } catch {
        setExercises([]);
      }
    };
    fetchExercises();
  }, [chapterId]);

  const handleExplain = async () => {
    setAiLoading(true);
    setAiResponse('');
    try {
      const { data } = await api.post(`/courses/${chapterId}/explain`, {
        question: aiQuestion || undefined,
      });
      setAiResponse(data.response);
    } catch {
      setAiResponse("Une erreur est survenue. Veuillez réessayer plus tard.");
    } finally {
      setAiLoading(false);
    }
  };

  const openModal = () => {
    setShowAiModal(true);
    setAiResponse('');
    setAiQuestion('');
  };

  const closeModal = () => {
    setShowAiModal(false);
    setAiResponse('');
    setAiQuestion('');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="max-w-4xl mx-auto">
        <Link
          href={`/courses/${subject}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4"
        >
          <FaArrowLeft className="text-sm" />
          Retour
        </Link>
        <Card className="p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-600">Chapitre introuvable</h3>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back button */}
      <Link
        href={`/courses/${subject}`}
        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <FaArrowLeft className="text-sm" />
        Retour aux chapitres
      </Link>

      {/* Header */}
      <Card className="p-8 mb-6">
        <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${subjectInfo?.badge || 'bg-gray-100 text-gray-600'}`}>
          {subjectInfo?.name || subject}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {chapter.title}
        </h1>
        {chapter.summary && (
          <p className="text-gray-500 mt-3 text-lg">{chapter.summary}</p>
        )}
      </Card>

      {/* Summary File (PDF/Image) */}
      {chapter.summaryFile && (() => {
        const fileUrl = `${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001'}${chapter.summaryFile}`;
        const isImage = chapter.summaryFile.match(/\.(jpg|jpeg|png|webp|gif)$/i);
        return (
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <FaFilePdf className="text-emerald-600" />
                Résumé du cours
              </h2>
              <div className="flex items-center gap-2">
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-colors"
                >
                  <FaExpand className="text-xs" />
                  Plein écran
                </a>
                <a
                  href={fileUrl}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  Télécharger
                </a>
              </div>
            </div>
            {isImage ? (
              <img src={fileUrl} alt="Résumé" className="w-full rounded-xl" />
            ) : (
              <iframe
                src={`${fileUrl}#toolbar=1&navpanes=1&scrollbar=1`}
                className="w-full rounded-xl border border-gray-200"
                style={{ height: '80vh' }}
                title="Résumé du cours"
                allow="fullscreen"
              />
            )}
          </Card>
        );
      })()}

      {/* Key Formulas */}
      {chapter.keyFormulas && chapter.keyFormulas.length > 0 && (
        <Card className="p-6 mb-6 border-l-4 border-accent-400 bg-accent-50/50">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
            <FaLightbulb className="text-accent-500" />
            Formules cles
          </h2>
          <div className="space-y-2">
            {chapter.keyFormulas.map((formula, i) => (
              <div
                key={i}
                className="bg-white rounded-lg px-4 py-3 font-mono text-sm border border-accent-200"
              >
                {formula}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Content */}
      <Card className="p-8 relative">
        {/* Floating AI button at top right */}
        <button
          onClick={openModal}
          className="absolute top-4 right-4 bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-full shadow-lg transition-colors"
          title="Expliquer avec l'IA"
        >
          <FaRobot className="text-sm" />
        </button>

        <div className="markdown-content prose prose-gray max-w-none">
          <ReactMarkdown>{chapter.content || ''}</ReactMarkdown>
        </div>
      </Card>

      {/* Linked Exercises */}
      {exercises.length > 0 && (
        <Card className="p-6 mt-6">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
            <FaPencilAlt className="text-emerald-600" />
            Exercices de ce chapitre
            <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              {exercises.length}
            </span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {exercises.map((ex) => {
              const diffStyles = {
                facile: 'bg-emerald-50 text-emerald-700',
                moyen: 'bg-amber-50 text-amber-700',
                difficile: 'bg-red-50 text-red-700',
              };
              return (
                <Link key={ex._id} href={`/exercises/${ex._id}`}>
                  <div className="bg-gray-50 hover:bg-white border border-gray-100 hover:border-emerald-200 rounded-xl p-4 transition-all hover:shadow-sm group">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${diffStyles[ex.difficulty] || 'bg-gray-100 text-gray-600'}`}>
                        {DIFFICULTY_LABELS[ex.difficulty]?.label || ex.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-600 capitalize">
                        {ex.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-800 line-clamp-2 mb-2">{ex.question || 'Exercice'}</p>
                    <span className="text-emerald-600 font-medium text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                      Resoudre <FaArrowRight className="text-[10px]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      )}

      {/* Prominent AI Explain button */}
      <div className="mt-6 flex justify-center">
        <Button
          variant="primary"
          size="lg"
          onClick={openModal}
          className="bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500"
        >
          <FaRobot />
          Expliquer avec l&apos;IA
        </Button>
      </div>

      {/* AI Explain Modal */}
      <Modal open={showAiModal} onClose={closeModal} maxWidth="max-w-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <FaRobot className="text-emerald-600" />
            Expliquer avec l&apos;IA
          </h2>
          <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition-colors">
            <FaTimes className="text-lg" />
          </button>
        </div>

        <div className="mb-4">
          <textarea
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            placeholder="Pose une question spécifique ou laisse vide pour une explication générale..."
            className="w-full border border-gray-300 rounded-xl p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            rows={3}
            disabled={aiLoading}
          />
        </div>

        <div className="mb-4">
          <Button variant="primary" size="md" onClick={handleExplain} loading={aiLoading} className="w-full">
            <FaRobot />
            {aiLoading ? 'Analyse en cours...' : 'Demander une explication'}
          </Button>
        </div>

        {aiLoading && (
          <div className="flex items-center justify-center py-8">
            <Spinner size="lg" />
            <span className="ml-3 text-gray-500">L&apos;IA analyse le chapitre...</span>
          </div>
        )}

        {aiResponse && !aiLoading && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <FaRobot className="text-emerald-600" />
              <span className="font-semibold text-emerald-900">Explication de l&apos;IA</span>
            </div>
            <div className="prose prose-sm prose-gray max-w-none text-gray-800">
              <ReactMarkdown>{aiResponse}</ReactMarkdown>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
