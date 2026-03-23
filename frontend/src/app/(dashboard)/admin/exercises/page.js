'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaFilePdf, FaImage, FaUpload } from 'react-icons/fa';
import Swal from 'sweetalert2';

const SUBJECTS = [
  { value: 'maths', label: 'Mathematiques' },
  { value: 'physique', label: 'Physique' },
  { value: 'sciences-naturelles', label: 'Sciences Naturelles' },
];

const DIFFICULTIES = [
  { value: 'facile', label: 'Facile' },
  { value: 'moyen', label: 'Moyen' },
  { value: 'difficile', label: 'Difficile' },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001';

function FilePreview({ url, label }) {
  if (!url) return null;
  const fullUrl = url.startsWith('http') ? url : `${API_BASE}${url}`;
  const isPdf = url.toLowerCase().endsWith('.pdf');

  return (
    <div className="mt-2">
      <p className="text-xs text-gray-500 mb-1">{label} :</p>
      {isPdf ? (
        <a
          href={fullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
        >
          <FaFilePdf />
          Voir le PDF
        </a>
      ) : (
        <img
          src={fullUrl}
          alt={label}
          className="max-w-xs max-h-40 rounded-lg border border-gray-200 object-contain"
        />
      )}
    </div>
  );
}

function FileUploadField({ label, file, existingUrl, onFileChange, onClear }) {
  const inputRef = useRef(null);

  const preview = file
    ? file.type === 'application/pdf'
      ? 'pdf'
      : URL.createObjectURL(file)
    : null;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-600 hover:border-emerald-400 hover:text-emerald-600 transition-colors"
        >
          <FaUpload className="text-xs" />
          {file ? file.name : 'Choisir un fichier'}
        </button>
        {(file || existingUrl) && (
          <button
            type="button"
            onClick={() => {
              onClear();
              if (inputRef.current) inputRef.current.value = '';
            }}
            className="text-red-400 hover:text-red-600 text-sm"
          >
            <FaTimes />
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp,application/pdf"
          onChange={(e) => onFileChange(e.target.files[0] || null)}
          className="hidden"
        />
      </div>
      {file && preview === 'pdf' && (
        <div className="mt-2 inline-flex items-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm">
          <FaFilePdf /> {file.name}
        </div>
      )}
      {file && preview && preview !== 'pdf' && (
        <img src={preview} alt="Apercu" className="mt-2 max-w-xs max-h-32 rounded-lg border border-gray-200 object-contain" />
      )}
      {!file && existingUrl && <FilePreview url={existingUrl} label="Fichier actuel" />}
    </div>
  );
}

export default function AdminExercises() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'qcm';

  const emptyForm = {
    subject: 'maths',
    type: type,
    difficulty: 'moyen',
    serie: [],
    courseId: '',
    question: '',
    questionInputMode: 'text', // 'text' or 'file'
    correctionInputMode: 'text', // 'text' or 'file'
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: type === 'qcm' ? 'A' : '',
    explanation: '',
    points: 1,
    questionImage: '',
    correctionImage: '',
  };

  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [questionFile, setQuestionFile] = useState(null);
  const [correctionFile, setCorrectionFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/dashboard');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.role === 'admin') {
      setLoading(true);
      fetchExercises();
      fetchCourses();
    }
  }, [user, type]);

  const fetchCourses = async () => {
    try {
      const { data } = await api.get('/admin/courses');
      setCourses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchExercises = async () => {
    try {
      const { data } = await api.get(`/admin/exercises?type=${type}`);
      setExercises(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const showMsg = (text, msgType = 'success') => {
    setMessage({ text, type: msgType });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSerieToggle = (s) => {
    setForm((prev) => ({
      ...prev,
      serie: prev.serie.includes(s) ? prev.serie.filter((x) => x !== s) : [...prev.serie, s],
    }));
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, type: type, correctAnswer: type === 'qcm' ? 'A' : '' });
    setQuestionFile(null);
    setCorrectionFile(null);
    setShowForm(true);
  };

  const openEdit = (ex) => {
    setEditing(ex._id);
    const opts = ex.options || [];
    const hasQuestionImage = !!ex.questionImage;
    const hasCorrectionImage = !!ex.correctionImage;

    setForm({
      subject: ex.subject,
      type: ex.type,
      difficulty: ex.difficulty,
      serie: ex.serie ? (Array.isArray(ex.serie) ? ex.serie : [ex.serie]) : [],
      courseId: ex.courseId?._id || ex.courseId || '',
      question: ex.question || '',
      questionInputMode: hasQuestionImage ? 'file' : 'text',
      correctionInputMode: hasCorrectionImage ? 'file' : 'text',
      optionA: opts.find((o) => o.label === 'A')?.text || '',
      optionB: opts.find((o) => o.label === 'B')?.text || '',
      optionC: opts.find((o) => o.label === 'C')?.text || '',
      optionD: opts.find((o) => o.label === 'D')?.text || '',
      correctAnswer: ex.correctAnswer || '',
      explanation: ex.explanation || '',
      points: ex.points || 1,
      questionImage: ex.questionImage || '',
      correctionImage: ex.correctionImage || '',
    });
    setQuestionFile(null);
    setCorrectionFile(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
    setQuestionFile(null);
    setCorrectionFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const selectedSerie = form.serie.length > 0 ? form.serie[0] : 'C';

    try {
      const formData = new FormData();
      formData.append('subject', form.subject);
      formData.append('type', form.type);
      formData.append('difficulty', form.difficulty);
      formData.append('serie', selectedSerie);
      formData.append('courseId', form.courseId || '');
      formData.append('points', String(form.points));
      formData.append('explanation', form.explanation);

      // Question: text or file
      if (form.type === 'structured' && form.questionInputMode === 'file') {
        formData.append('question', form.question || '');
        if (questionFile) {
          formData.append('questionFile', questionFile);
        }
      } else {
        formData.append('question', form.question);
      }

      // Correction: text or file
      if (form.type === 'structured' && form.correctionInputMode === 'file') {
        formData.append('correctAnswer', form.correctAnswer || '');
        if (correctionFile) {
          formData.append('correctionFile', correctionFile);
        }
      } else {
        formData.append('correctAnswer', form.correctAnswer);
      }

      // QCM options
      if (form.type === 'qcm') {
        const options = [
          { label: 'A', text: form.optionA },
          { label: 'B', text: form.optionB },
          { label: 'C', text: form.optionC },
          { label: 'D', text: form.optionD },
        ];
        formData.append('options', JSON.stringify(options));
      } else {
        formData.append('options', JSON.stringify([]));
      }

      if (editing) {
        await api.put(`/admin/exercises/${editing}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Exercice mis a jour avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      } else {
        await api.post('/admin/exercises', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Exercice cree avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      }
      closeForm();
      fetchExercises();
    } catch (error) {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: error.response?.data?.message || 'Erreur lors de la sauvegarde.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Confirmer la suppression',
      text: 'Cette action est irreversible.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#059669',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Supprimer',
      cancelButtonText: 'Annuler',
    });
    if (!result.isConfirmed) return;
    try {
      await api.delete(`/admin/exercises/${id}`);
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Exercice supprime avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      fetchExercises();
    } catch (error) {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: error.response?.data?.message || 'Erreur lors de la suppression.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    }
  };

  if (authLoading || !user || user.role !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  const pageTitle = type === 'qcm' ? 'Exercices QCM' : 'Exercices Questions Directes';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{pageTitle}</h1>
          <p className="text-gray-500 mt-1">{exercises.length} exercices au total</p>
        </div>
        <Button onClick={openCreate} size="sm">
          <FaPlus className="text-sm" />
          Ajouter un exercice
        </Button>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`p-4 rounded-xl text-sm font-medium ${
            message.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {editing ? 'Modifier l\'exercice' : 'Nouvel exercice'}
            </h2>
            <button onClick={closeForm} className="text-gray-400 hover:text-gray-600">
              <FaTimes className="text-lg" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Matiere</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                >
                  {SUBJECTS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Difficulte</label>
                <select
                  value={form.difficulty}
                  onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                >
                  {DIFFICULTIES.map((d) => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>

              {/* Points */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
                <input
                  type="number"
                  value={form.points}
                  onChange={(e) => setForm({ ...form, points: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  min="1"
                  required
                />
              </div>
            </div>

            {/* Serie checkboxes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Serie</label>
              <div className="flex gap-4">
                {['C', 'D'].map((s) => (
                  <label key={s} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.serie.includes(s)}
                      onChange={() => handleSerieToggle(s)}
                      className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">Serie {s}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Chapitre (lier a un cours) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Chapitre (lier a un cours)</label>
              <select
                value={form.courseId}
                onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="">-- Aucun chapitre --</option>
                {courses
                  .filter((c) => c.subject === form.subject)
                  .sort((a, b) => a.chapter - b.chapter)
                  .map((c) => (
                    <option key={c._id} value={c._id}>
                      Chap. {c.chapter} - {c.title}
                    </option>
                  ))}
              </select>
            </div>

            {/* Question - structured type gets text/file toggle */}
            {type === 'structured' ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
                <div className="flex gap-4 mb-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="questionInputMode"
                      value="text"
                      checked={form.questionInputMode === 'text'}
                      onChange={() => {
                        setForm({ ...form, questionInputMode: 'text' });
                        setQuestionFile(null);
                      }}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">Texte</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="questionInputMode"
                      value="file"
                      checked={form.questionInputMode === 'file'}
                      onChange={() => setForm({ ...form, questionInputMode: 'file' })}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">Fichier (PDF/Image)</span>
                  </label>
                </div>

                {form.questionInputMode === 'text' ? (
                  <textarea
                    value={form.question}
                    onChange={(e) => setForm({ ...form, question: e.target.value })}
                    rows={3}
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Saisissez la question..."
                  />
                ) : (
                  <FileUploadField
                    label="Fichier de la question"
                    file={questionFile}
                    existingUrl={form.questionImage}
                    onFileChange={setQuestionFile}
                    onClear={() => {
                      setQuestionFile(null);
                      setForm({ ...form, questionImage: '' });
                    }}
                  />
                )}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
                <textarea
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  rows={3}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>
            )}

            {/* QCM Options */}
            {type === 'qcm' && (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Options</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['A', 'B', 'C', 'D'].map((label) => (
                    <div key={label} className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
                        {label}
                      </span>
                      <input
                        type="text"
                        value={form[`option${label}`]}
                        onChange={(e) => setForm({ ...form, [`option${label}`]: e.target.value })}
                        placeholder={`Option ${label}`}
                        className="flex-1 rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Correct Answer */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reponse correcte</label>
              {type === 'qcm' ? (
                <select
                  value={form.correctAnswer}
                  onChange={(e) => setForm({ ...form, correctAnswer: e.target.value })}
                  className="w-full md:w-48 rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                >
                  {['A', 'B', 'C', 'D'].map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              ) : (
                <>
                  {/* Correction - structured type gets text/file toggle */}
                  <div className="flex gap-4 mb-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="correctionInputMode"
                        value="text"
                        checked={form.correctionInputMode === 'text'}
                        onChange={() => {
                          setForm({ ...form, correctionInputMode: 'text' });
                          setCorrectionFile(null);
                        }}
                        className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-sm text-gray-700">Texte</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="correctionInputMode"
                        value="file"
                        checked={form.correctionInputMode === 'file'}
                        onChange={() => setForm({ ...form, correctionInputMode: 'file' })}
                        className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-sm text-gray-700">Fichier (PDF/Image)</span>
                    </label>
                  </div>

                  {form.correctionInputMode === 'text' ? (
                    <textarea
                      value={form.correctAnswer}
                      onChange={(e) => setForm({ ...form, correctAnswer: e.target.value })}
                      rows={3}
                      className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Saisissez la correction..."
                    />
                  ) : (
                    <FileUploadField
                      label="Fichier de la correction"
                      file={correctionFile}
                      existingUrl={form.correctionImage}
                      onFileChange={setCorrectionFile}
                      onClear={() => {
                        setCorrectionFile(null);
                        setForm({ ...form, correctionImage: '' });
                      }}
                    />
                  )}
                </>
              )}
            </div>

            {/* Explanation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Explication (optionnel)</label>
              <textarea
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                rows={3}
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Ajoutez une explication si necessaire..."
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving} size="sm">
                {editing ? 'Mettre a jour' : 'Creer l\'exercice'}
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={closeForm}>
                Annuler
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Matiere</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Chapitre</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Question</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Difficulte</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Serie</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Fichiers</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {exercises.map((ex) => (
                  <tr key={ex._id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        {SUBJECTS.find((s) => s.value === ex.subject)?.label || ex.subject}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 text-xs">
                      {ex.courseId ? (
                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                          Chap. {ex.courseId.chapter} - {ex.courseId.title?.substring(0, 20)}{ex.courseId.title?.length > 20 ? '...' : ''}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-gray-900 max-w-xs truncate">
                      {ex.question
                        ? `${ex.question.substring(0, 80)}${ex.question.length > 80 ? '...' : ''}`
                        : ex.questionImage
                        ? <span className="text-gray-400 italic">Fichier joint</span>
                        : <span className="text-gray-400">-</span>}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        ex.difficulty === 'facile'
                          ? 'bg-green-50 text-green-700'
                          : ex.difficulty === 'moyen'
                          ? 'bg-yellow-50 text-yellow-700'
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {ex.difficulty}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{ex.serie}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {ex.questionImage && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
                            {ex.questionImage.endsWith('.pdf') ? <FaFilePdf /> : <FaImage />}
                            Q
                          </span>
                        )}
                        {ex.correctionImage && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-600 rounded text-xs">
                            {ex.correctionImage.endsWith('.pdf') ? <FaFilePdf /> : <FaImage />}
                            C
                          </span>
                        )}
                        {!ex.questionImage && !ex.correctionImage && (
                          <span className="text-gray-400 text-xs">-</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(ex)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(ex._id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {exercises.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400">
                      Aucun exercice pour le moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
