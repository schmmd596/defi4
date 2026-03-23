'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { SUBJECTS, DIFFICULTY_LABELS } from '@/lib/constants';
import { FaArrowLeft, FaCheck, FaTimes, FaLightbulb, FaRedo, FaRobot, FaFilePdf } from 'react-icons/fa';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001';

function MediaDisplay({ url, label }) {
  if (!url) return null;
  const fullUrl = url.startsWith('http') ? url : `${API_BASE}${url}`;
  const isPdf = url.toLowerCase().endsWith('.pdf');

  if (isPdf) {
    return (
      <div className="my-4">
        <a
          href={fullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 bg-red-50 text-red-700 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors border border-red-200"
        >
          <FaFilePdf className="text-lg" />
          {label} (PDF)
        </a>
      </div>
    );
  }

  return (
    <div className="my-4">
      <img
        src={fullUrl}
        alt={label}
        className="max-w-full rounded-xl border border-gray-200 shadow-sm"
      />
    </div>
  );
}

export default function ExerciseDetailPage() {
  const { exerciseId } = useParams();
  const router = useRouter();
  const [exercise, setExercise] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // AI chat modal state
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const fetchExercise = async () => {
      try {
        const { data } = await api.get(`/exercises/${exerciseId}`);
        setExercise(data.exercise || data);
      } catch {
        setExercise(null);
      } finally {
        setLoading(false);
      }
    };
    fetchExercise();
  }, [exerciseId]);

  const handleSubmit = async () => {
    if (!selectedAnswer) return;
    setSubmitting(true);
    try {
      const { data } = await api.post(`/exercises/${exerciseId}/submit`, {
        answer: selectedAnswer,
      });
      setResult(data);
    } catch {
      setResult({ correct: false, message: 'Erreur lors de la soumission.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRepeat = () => {
    setResult(null);
    setSelectedAnswer('');
  };

  const handleAskAI = async () => {
    if (!aiQuestion.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    try {
      const { data } = await api.post(`/exercises/${exerciseId}/ask-ai`, {
        question: aiQuestion,
      });
      setAiResponse(data.response);
    } catch {
      setAiResponse('Erreur lors de la communication avec l\'IA. Veuillez réessayer.');
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="max-w-3xl mx-auto">
        <Link href="/exercises" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
          <FaArrowLeft className="text-sm" /> Retour
        </Link>
        <Card className="p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-600">Exercice introuvable</h3>
        </Card>
      </div>
    );
  }

  const subjectInfo = SUBJECTS[exercise.subject];
  const diffInfo = DIFFICULTY_LABELS[exercise.difficulty];
  const options = exercise.options || exercise.choices || [];

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/exercises"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <FaArrowLeft className="text-sm" />
        Retour aux exercices
      </Link>

      {/* Already done banner */}
      {exercise.alreadyDone && !result && (
        <Card className="p-4 mb-6 border-l-4 border-blue-400 bg-blue-50/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
              <FaCheck className="text-blue-600 text-sm" />
            </div>
            <div>
              <p className="text-blue-800 font-semibold">Vous avez déjà résolu cet exercice</p>
              <p className="text-blue-600 text-sm">
                Votre réponse précédente : <strong>{exercise.previousAnswer}</strong>
                {exercise.previousScore !== undefined && (
                  <span> — Score : {exercise.previousScore} pts</span>
                )}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Exercise Card */}
      <Card className="p-8 mb-6">
        <div className="flex items-center gap-2 mb-6">
          {subjectInfo && (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${subjectInfo.badge}`}>
              {subjectInfo.name}
            </span>
          )}
          {diffInfo && (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${diffInfo.color}`}>
              {diffInfo.label}
            </span>
          )}
          {exercise.type && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 capitalize">
              {exercise.type}
            </span>
          )}
        </div>

        {exercise.question && (
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {exercise.question}
          </h2>
        )}

        {exercise.questionImage && (
          <MediaDisplay url={exercise.questionImage} label="Voir l'exercice" />
        )}

        {!exercise.question && !exercise.questionImage && (
          <h2 className="text-xl font-bold text-gray-400 mb-8 italic">
            Aucun contenu disponible
          </h2>
        )}

        {/* QCM Options */}
        {options.length > 0 && (
          <div className="space-y-3 mb-8">
            {options.map((option, i) => {
              const letter = option.label || String.fromCharCode(65 + i);
              const optionText = typeof option === 'string' ? option : option.text;
              const isSelected = selectedAnswer === letter;
              const isCorrect = result && (result.correctAnswer === letter || result.correct_answer === letter);
              const isWrong = result && isSelected && !result.correct;

              let borderClass = 'border-gray-200 hover:border-primary-300';
              if (result) {
                if (isCorrect) borderClass = 'border-green-400 bg-green-50';
                else if (isWrong) borderClass = 'border-red-400 bg-red-50';
                else borderClass = 'border-gray-200';
              } else if (isSelected) {
                borderClass = 'border-primary-500 bg-primary-50';
              }

              return (
                <button
                  key={i}
                  onClick={() => !result && setSelectedAnswer(letter)}
                  disabled={!!result}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${borderClass} disabled:cursor-default`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 ${
                      result
                        ? isCorrect
                          ? 'bg-green-500 text-white'
                          : isWrong
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 text-gray-500'
                        : isSelected
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {result && isCorrect ? <FaCheck /> : result && isWrong ? <FaTimes /> : letter}
                  </div>
                  <span className="text-gray-900 font-medium">{optionText}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Text answer for non-QCM */}
        {options.length === 0 && !result && (
          <div className="mb-8">
            <textarea
              value={selectedAnswer}
              onChange={(e) => setSelectedAnswer(e.target.value)}
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none text-gray-900"
              rows={4}
              placeholder="Ecris ta reponse ici..."
            />
          </div>
        )}

        {/* Submit Button */}
        {!result && (
          <div className="flex gap-3">
            <Button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              loading={submitting}
              className="flex-1"
            >
              Valider ma reponse
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowAIModal(true)}
              className="shrink-0"
            >
              <FaRobot className="text-emerald-500" />
              Demander à l&apos;IA
            </Button>
          </div>
        )}

        {/* Post-result action buttons */}
        {result && (
          <div className="flex gap-3 mt-2">
            {result.correct ? (
              <Button
                onClick={() => router.push('/exercises')}
                className="flex-1 bg-green-600 hover:bg-green-700 focus:ring-green-500"
              >
                <FaCheck />
                Terminer
              </Button>
            ) : (
              <>
                <Button
                  variant="danger"
                  onClick={() => router.push('/exercises')}
                  className="flex-1"
                >
                  <FaTimes />
                  Terminer
                </Button>
                <Button
                  onClick={handleRepeat}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 focus:ring-orange-400"
                >
                  <FaRedo />
                  Répéter
                </Button>
              </>
            )}
            <Button
              variant="outline"
              onClick={() => setShowAIModal(true)}
              className="shrink-0"
            >
              <FaRobot className="text-emerald-500" />
              Demander à l&apos;IA
            </Button>
          </div>
        )}
      </Card>

      {/* Result */}
      {result && (
        <Card className={`p-6 mb-6 border-l-4 animate-fade-in ${result.correct ? 'border-green-400 bg-green-50/50' : 'border-red-400 bg-red-50/50'}`}>
          <div className="flex items-center gap-3 mb-3">
            {result.correct ? (
              <>
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <FaCheck className="text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-green-700">Bonne reponse !</h3>
              </>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <FaTimes className="text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-red-700">Mauvaise reponse</h3>
              </>
            )}
          </div>
          {!result.correct && result.correctAnswer && (
            <p className="text-gray-700 mb-2">
              La bonne reponse etait : <strong>{result.correctAnswer}</strong>
            </p>
          )}
        </Card>
      )}

      {/* Correction Image */}
      {result && exercise.correctionImage && (
        <Card className="p-6 mb-6 border-l-4 border-purple-400 animate-fade-in">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Correction</h3>
          <MediaDisplay url={exercise.correctionImage} label="Voir la correction" />
        </Card>
      )}

      {/* Explanation */}
      {result && (result.explanation || result.detailedExplanation) && (
        <Card className="p-6 border-l-4 border-accent-400 animate-fade-in">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-3">
            <FaLightbulb className="text-accent-500" />
            Explication
          </h3>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {result.explanation || result.detailedExplanation}
          </p>
        </Card>
      )}

      {/* AI Chat Modal */}
      <Modal open={showAIModal} onClose={() => { setShowAIModal(false); setAiResponse(''); setAiQuestion(''); }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <FaRobot className="text-emerald-500" />
            Demander à l&apos;IA
          </h3>
          <button
            onClick={() => { setShowAIModal(false); setAiResponse(''); setAiQuestion(''); }}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Pose une question sur cet exercice. L&apos;IA t&apos;aidera à comprendre sans donner la réponse directement.
        </p>

        <textarea
          value={aiQuestion}
          onChange={(e) => setAiQuestion(e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none text-gray-900 text-sm"
          rows={3}
          placeholder="Ex: Je ne comprends pas comment résoudre cette équation..."
        />

        <Button
          onClick={handleAskAI}
          disabled={!aiQuestion.trim()}
          loading={aiLoading}
          className="mt-3 w-full"
        >
          <FaRobot />
          Envoyer
        </Button>

        {aiResponse && (
          <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {aiResponse}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
