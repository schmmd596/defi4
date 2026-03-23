'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { SUBJECTS } from '@/lib/constants';
import { FaArrowLeft, FaEye, FaEyeSlash, FaStar, FaFilePdf } from 'react-icons/fa';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001';

function isImageFile(filePath) {
  if (!filePath) return false;
  return /\.(jpg|jpeg|png|gif|webp)$/i.test(filePath);
}

function isPdfFile(filePath) {
  if (!filePath) return false;
  return /\.pdf$/i.test(filePath);
}

export default function AnnaleDetailPage() {
  const { annaleId } = useParams();
  const [annale, setAnnale] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCorrection, setShowCorrection] = useState({});
  const [showCorrectionFile, setShowCorrectionFile] = useState(false);

  useEffect(() => {
    const fetchAnnale = async () => {
      try {
        const { data } = await api.get(`/annales/${annaleId}`);
        setAnnale(data.annale || data);
      } catch {
        setAnnale(null);
      } finally {
        setLoading(false);
      }
    };
    fetchAnnale();
  }, [annaleId]);

  const toggleCorrection = (index) => {
    setShowCorrection((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!annale) {
    return (
      <div className="max-w-4xl mx-auto">
        <Link href="/annales" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
          <FaArrowLeft className="text-sm" /> Retour
        </Link>
        <Card className="p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-600">Annale introuvable</h3>
        </Card>
      </div>
    );
  }

  const subjectInfo = SUBJECTS[annale.subject];
  const exercises = annale.exercises || [];
  const hasAnnaleFile = annale.annaleFile && annale.annaleFile.length > 0;
  const hasCorrectionFile = annale.correctionFile && annale.correctionFile.length > 0;
  const hasExercises = exercises.length > 0;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/annales"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <FaArrowLeft className="text-sm" />
        Retour aux annales
      </Link>

      {/* Header */}
      <Card className="p-8 mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {subjectInfo && (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${subjectInfo.badge}`}>
              {subjectInfo.name}
            </span>
          )}
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            Serie {annale.serie || 'C/D'}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            {annale.session || 'Session normale'}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Baccalaureat {annale.year}
        </h1>
        {hasExercises && (
          <p className="text-gray-500 mt-2">
            {exercises.length} exercice{exercises.length !== 1 ? 's' : ''}
          </p>
        )}
      </Card>

      {/* Annale File Display */}
      {hasAnnaleFile && (
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FaFilePdf className="text-emerald-500" />
            Sujet de l{"'"}annale
          </h2>
          {isPdfFile(annale.annaleFile) ? (
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <iframe
                src={`${API_BASE}${annale.annaleFile}`}
                className="w-full"
                style={{ height: '80vh', minHeight: '500px' }}
                title="Annale PDF"
              />
            </div>
          ) : isImageFile(annale.annaleFile) ? (
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <img
                src={`${API_BASE}${annale.annaleFile}`}
                alt="Sujet de l'annale"
                className="w-full h-auto"
              />
            </div>
          ) : null}
        </Card>
      )}

      {/* Correction File Display */}
      {hasCorrectionFile && (
        <Card className="p-6 mb-8">
          <button
            onClick={() => setShowCorrectionFile(!showCorrectionFile)}
            className="flex items-center gap-2 text-base font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            {showCorrectionFile ? <FaEyeSlash /> : <FaEye />}
            {showCorrectionFile ? 'Masquer la correction' : 'Voir la correction'}
          </button>
          {showCorrectionFile && (
            <div className="mt-4">
              {isPdfFile(annale.correctionFile) ? (
                <div className="rounded-xl overflow-hidden border border-gray-200">
                  <iframe
                    src={`${API_BASE}${annale.correctionFile}`}
                    className="w-full"
                    style={{ height: '80vh', minHeight: '500px' }}
                    title="Correction PDF"
                  />
                </div>
              ) : isImageFile(annale.correctionFile) ? (
                <div className="rounded-xl overflow-hidden border border-gray-200">
                  <img
                    src={`${API_BASE}${annale.correctionFile}`}
                    alt="Correction de l'annale"
                    className="w-full h-auto"
                  />
                </div>
              ) : null}
            </div>
          )}
        </Card>
      )}

      {/* Exercises */}
      {hasExercises && (
        <div className="space-y-6">
          {exercises.map((ex, index) => (
            <Card key={index} className="p-6 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Exercice {ex.number || index + 1}
                  </h3>
                  {ex.title && (
                    <p className="text-sm text-gray-500 mt-0.5">{ex.title}</p>
                  )}
                </div>
                {ex.points > 0 && (
                  <span className="flex items-center gap-1 text-sm font-medium text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                    <FaStar className="text-xs" />
                    {ex.points} pt{ex.points !== 1 ? 's' : ''}
                  </span>
                )}
              </div>

              {ex.text && (
                <div className="text-gray-700 mb-4 leading-relaxed">
                  <ReactMarkdown>{ex.text}</ReactMarkdown>
                </div>
              )}

              {/* Correction Toggle */}
              {ex.correction && (
                <>
                  <button
                    onClick={() => toggleCorrection(index)}
                    className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    {showCorrection[index] ? (
                      <>
                        <FaEyeSlash /> Masquer la correction
                      </>
                    ) : (
                      <>
                        <FaEye /> Voir la correction
                      </>
                    )}
                  </button>

                  {showCorrection[index] && (
                    <div className="mt-4 p-5 bg-green-50 rounded-xl border border-green-200 animate-fade-in">
                      <h4 className="font-semibold text-green-800 mb-2">Correction :</h4>
                      <div className="text-green-900 leading-relaxed markdown-content">
                        <ReactMarkdown>{ex.correction}</ReactMarkdown>
                      </div>
                    </div>
                  )}
                </>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!hasAnnaleFile && !hasExercises && (
        <Card className="p-12 text-center">
          <p className="text-gray-400">Cette annale ne contient pas encore de contenu.</p>
        </Card>
      )}
    </div>
  );
}
