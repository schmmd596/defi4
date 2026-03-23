'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaMinus, FaChevronDown, FaChevronUp, FaFilePdf, FaFileImage, FaUpload } from 'react-icons/fa';
import Swal from 'sweetalert2';
import Modal from '@/components/ui/Modal';

const SUBJECTS = [
  { value: 'maths', label: 'Mathematiques', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', gradient: 'from-blue-500 to-blue-600', badge: 'bg-blue-100 text-blue-700' },
  { value: 'physique', label: 'Physique', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', gradient: 'from-purple-500 to-purple-600', badge: 'bg-purple-100 text-purple-700' },
  { value: 'sciences-naturelles', label: 'Sciences Naturelles', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', gradient: 'from-green-500 to-green-600', badge: 'bg-green-100 text-green-700' },
];

const SESSIONS = [
  { value: 'normale', label: 'Normale' },
  { value: 'rattrapage', label: 'Rattrapage' },
];

const emptyExercise = { number: 1, title: '', text: '', points: 0, correction: '' };

function AdminAnnalesContent() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serie = searchParams.get('serie') || 'C';

  const [annales, setAnnales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formSubject, setFormSubject] = useState('maths');
  const [mode, setMode] = useState('texte');
  const [form, setForm] = useState({
    year: new Date().getFullYear(),
    session: 'normale',
    exercises: [{ ...emptyExercise }],
  });
  const [annaleFileInput, setAnnaleFileInput] = useState(null);
  const [correctionFileInput, setCorrectionFileInput] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/dashboard');
    }
  }, [user, authLoading, router]);

  const fetchAnnales = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/admin/annales?serie=${serie}`);
      setAnnales(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [serie]);

  useEffect(() => {
    if (user?.role === 'admin') fetchAnnales();
  }, [user, fetchAnnales]);

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const getAnnalesForSubject = (subjectValue) => {
    return annales.filter((a) => a.subject === subjectValue);
  };

  const openCreate = (subjectValue) => {
    setEditing(null);
    setFormSubject(subjectValue);
    setMode('texte');
    setForm({
      year: new Date().getFullYear(),
      session: 'normale',
      exercises: [{ ...emptyExercise }],
    });
    setAnnaleFileInput(null);
    setCorrectionFileInput(null);
    setShowForm(true);
  };

  const openEdit = (annale) => {
    setEditing(annale._id);
    setFormSubject(annale.subject);

    const hasFiles = annale.annaleFile || annale.correctionFile;
    const hasExercises = annale.exercises && annale.exercises.length > 0;

    setMode(hasFiles && !hasExercises ? 'fichier' : 'texte');
    setForm({
      year: annale.year,
      session: annale.session,
      exercises: annale.exercises && annale.exercises.length > 0
        ? annale.exercises.map((ex) => ({
            number: ex.number,
            title: ex.title || '',
            text: ex.text || '',
            points: ex.points || 0,
            correction: ex.correction || '',
          }))
        : [{ ...emptyExercise }],
    });
    setAnnaleFileInput(null);
    setCorrectionFileInput(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const addExercise = () => {
    setForm((prev) => ({
      ...prev,
      exercises: [
        ...prev.exercises,
        { ...emptyExercise, number: prev.exercises.length + 1 },
      ],
    }));
  };

  const removeExercise = (index) => {
    setForm((prev) => ({
      ...prev,
      exercises: prev.exercises
        .filter((_, i) => i !== index)
        .map((ex, i) => ({ ...ex, number: i + 1 })),
    }));
  };

  const updateExercise = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex, i) =>
        i === index ? { ...ex, [field]: value } : ex
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append('year', Number(form.year));
      formData.append('session', form.session);
      formData.append('subject', formSubject);
      formData.append('serie', serie);

      if (mode === 'texte') {
        const exercises = form.exercises.map((ex) => ({
          ...ex,
          number: Number(ex.number),
          points: Number(ex.points),
        }));
        formData.append('exercises', JSON.stringify(exercises));
      } else {
        formData.append('exercises', JSON.stringify([]));
      }

      if (annaleFileInput) {
        formData.append('annaleFile', annaleFileInput);
      }
      if (correctionFileInput) {
        formData.append('correctionFile', correctionFileInput);
      }

      const config = { headers: { 'Content-Type': 'multipart/form-data' } };

      if (editing) {
        await api.put(`/admin/annales/${editing}`, formData, config);
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Annale mise a jour avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      } else {
        await api.post('/admin/annales', formData, config);
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Annale creee avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      }
      closeForm();
      fetchAnnales();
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
      await api.delete(`/admin/annales/${id}`);
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Annale supprimee avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      fetchAnnales();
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Annales - Serie {serie}</h1>
        <p className="text-gray-500 mt-1">
          {annales.length} annale{annales.length !== 1 ? 's' : ''} au total
        </p>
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

      {/* Subject Cards */}
      <div className="space-y-4">
        {SUBJECTS.map((subj) => {
          const subjectAnnales = getAnnalesForSubject(subj.value);
          const isExpanded = expandedSubject === subj.value;

          return (
            <Card key={subj.value} className="overflow-hidden">
              {/* Subject Header */}
              <button
                type="button"
                onClick={() => setExpandedSubject(isExpanded ? null : subj.value)}
                className={`w-full flex items-center justify-between p-5 transition-colors hover:bg-gray-50`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${subj.gradient} flex items-center justify-center`}>
                    <span className="text-white font-bold text-sm">
                      {subj.label.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">{subj.label}</h3>
                    <p className="text-sm text-gray-500">
                      {subjectAnnales.length} annale{subjectAnnales.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    onClick={(e) => { e.stopPropagation(); openCreate(subj.value); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-sm font-medium transition-colors cursor-pointer"
                  >
                    <FaPlus className="text-xs" />
                    Ajouter
                  </span>
                  {isExpanded ? (
                    <FaChevronUp className="text-gray-400" />
                  ) : (
                    <FaChevronDown className="text-gray-400" />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-gray-100">
                  {subjectAnnales.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">
                      Aucune annale pour cette matiere.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="text-left py-3 px-4 font-medium text-gray-500">Annee</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-500">Session</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-500">Contenu</th>
                            <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {subjectAnnales.map((annale) => (
                            <tr key={annale._id} className="border-b border-gray-50 hover:bg-gray-50">
                              <td className="py-3 px-4 font-medium text-gray-900">{annale.year}</td>
                              <td className="py-3 px-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  annale.session === 'normale'
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'bg-orange-50 text-orange-700'
                                }`}>
                                  {annale.session}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-gray-600">
                                <div className="flex items-center gap-2">
                                  {annale.exercises && annale.exercises.length > 0 && (
                                    <span className="text-sm">
                                      {annale.exercises.length} exercice{annale.exercises.length !== 1 ? 's' : ''}
                                    </span>
                                  )}
                                  {annale.annaleFile && (
                                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600">
                                      <FaFilePdf className="text-xs" /> Fichier
                                    </span>
                                  )}
                                  {annale.correctionFile && (
                                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">
                                      <FaFilePdf className="text-xs" /> Correction
                                    </span>
                                  )}
                                  {(!annale.exercises || annale.exercises.length === 0) && !annale.annaleFile && (
                                    <span className="text-gray-400 text-sm">Vide</span>
                                  )}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => openEdit(annale)}
                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Modifier"
                                  >
                                    <FaEdit />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(annale._id)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Supprimer"
                                  >
                                    <FaTrash />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Form Modal */}
      <Modal open={showForm} onClose={closeForm} maxWidth="max-w-3xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                {editing ? "Modifier l'annale" : 'Nouvelle annale'}
                {' - '}
                <span className="text-emerald-600">
                  {SUBJECTS.find((s) => s.value === formSubject)?.label}
                </span>
                {' (Serie '}
                {serie}
                {')'}
              </h2>
              <button onClick={closeForm} className="text-gray-400 hover:text-gray-600">
                <FaTimes className="text-lg" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Year + Session */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Annee</label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                    min="2000"
                    max="2100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Session</label>
                  <select
                    value={form.session}
                    onChange={(e) => setForm({ ...form, session: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                  >
                    {SESSIONS.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Mode Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mode de saisie</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="mode"
                      value="fichier"
                      checked={mode === 'fichier'}
                      onChange={() => setMode('fichier')}
                      className="text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Mode Fichier</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="mode"
                      value="texte"
                      checked={mode === 'texte'}
                      onChange={() => setMode('texte')}
                      className="text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Mode Texte</span>
                  </label>
                </div>
              </div>

              {/* Mode Fichier */}
              {mode === 'fichier' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fichier de l{"'"}annale (PDF ou image)
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 cursor-pointer transition-colors text-sm text-gray-600 hover:text-emerald-600">
                        <FaUpload className="text-sm" />
                        {annaleFileInput ? annaleFileInput.name : 'Choisir un fichier'}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp,.gif"
                          className="hidden"
                          onChange={(e) => setAnnaleFileInput(e.target.files[0] || null)}
                        />
                      </label>
                      {annaleFileInput && (
                        <button
                          type="button"
                          onClick={() => setAnnaleFileInput(null)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <FaTimes />
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fichier de correction (PDF ou image)
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 cursor-pointer transition-colors text-sm text-gray-600 hover:text-emerald-600">
                        <FaUpload className="text-sm" />
                        {correctionFileInput ? correctionFileInput.name : 'Choisir un fichier'}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp,.gif"
                          className="hidden"
                          onChange={(e) => setCorrectionFileInput(e.target.files[0] || null)}
                        />
                      </label>
                      {correctionFileInput && (
                        <button
                          type="button"
                          onClick={() => setCorrectionFileInput(null)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <FaTimes />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Mode Texte - Exercises */}
              {mode === 'texte' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-gray-700">
                      Exercices ({form.exercises.length})
                    </label>
                    <button
                      type="button"
                      onClick={addExercise}
                      className="flex items-center gap-1.5 text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      <FaPlus className="text-xs" />
                      Ajouter un exercice
                    </button>
                  </div>

                  {form.exercises.map((ex, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-700">
                          Exercice {index + 1}
                        </span>
                        {form.exercises.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeExercise(index)}
                            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium"
                          >
                            <FaMinus className="text-xs" />
                            Supprimer
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <div className="md:col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">Numero</label>
                          <input
                            type="number"
                            value={ex.number}
                            onChange={(e) => updateExercise(index, 'number', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            required
                            min="1"
                          />
                        </div>
                        <div className="md:col-span-5">
                          <label className="block text-xs font-medium text-gray-500 mb-1">Titre (optionnel)</label>
                          <input
                            type="text"
                            value={ex.title}
                            onChange={(e) => updateExercise(index, 'title', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            placeholder="Ex: Calcul integral"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-medium text-gray-500 mb-1">Points</label>
                          <input
                            type="number"
                            value={ex.points}
                            onChange={(e) => updateExercise(index, 'points', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            min="0"
                          />
                        </div>
                        <div className="md:col-span-3"></div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Enonce de l{"'"}exercice</label>
                        <textarea
                          value={ex.text}
                          onChange={(e) => updateExercise(index, 'text', e.target.value)}
                          rows={3}
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Texte de l'exercice..."
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Correction</label>
                        <textarea
                          value={ex.correction}
                          onChange={(e) => updateExercise(index, 'correction', e.target.value)}
                          rows={3}
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Correction de l'exercice..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button type="submit" loading={saving} size="sm">
                  {editing ? 'Mettre a jour' : "Creer l'annale"}
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={closeForm}>
                  Annuler
                </Button>
              </div>
            </form>
      </Modal>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Spinner size="lg" />
        </div>
      )}
    </div>
  );
}

export default function AdminAnnales() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    }>
      <AdminAnnalesContent />
    </Suspense>
  );
}
