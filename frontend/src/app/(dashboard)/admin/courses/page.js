'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCalculator, FaAtom, FaLeaf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Swal from 'sweetalert2';

const SUBJECTS = [
  {
    value: 'maths',
    label: 'Mathematiques',
    icon: FaCalculator,
    color: 'blue',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    iconBg: 'bg-blue-100',
    hoverBg: 'hover:bg-blue-50',
    ring: 'ring-blue-300',
  },
  {
    value: 'physique',
    label: 'Physique',
    icon: FaAtom,
    color: 'purple',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
    iconBg: 'bg-purple-100',
    hoverBg: 'hover:bg-purple-50',
    ring: 'ring-purple-300',
  },
  {
    value: 'sciences-naturelles',
    label: 'Sciences Naturelles',
    icon: FaLeaf,
    color: 'green',
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
    iconBg: 'bg-green-100',
    hoverBg: 'hover:bg-green-50',
    ring: 'ring-green-300',
  },
];

export default function AdminCourses() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serie = searchParams.get('serie') || 'C';

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [showForm, setShowForm] = useState(null); // subject value when form is open
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', chapter: '' });
  const [summaryFileInput, setSummaryFileInput] = useState(null);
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
      fetchCourses();
    }
  }, [user, serie]);

  const fetchCourses = async () => {
    try {
      const { data } = await api.get(`/admin/courses?serie=${serie}`);
      setCourses(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const getSubjectCourses = (subjectValue) => {
    return courses
      .filter((c) => c.subject === subjectValue)
      .sort((a, b) => a.chapter - b.chapter);
  };

  const toggleSubject = (subjectValue) => {
    if (expandedSubject === subjectValue) {
      setExpandedSubject(null);
      setShowForm(null);
      setEditing(null);
    } else {
      setExpandedSubject(subjectValue);
      setShowForm(null);
      setEditing(null);
    }
  };

  const openCreate = (subjectValue) => {
    setEditing(null);
    setForm({ title: '', chapter: '' });
    setSummaryFileInput(null);
    setShowForm(subjectValue);
  };

  const openEdit = (course) => {
    setEditing(course._id);
    setForm({
      title: course.title,
      chapter: course.chapter,
    });
    setSummaryFileInput(null);
    setShowForm(course.subject);
  };

  const closeForm = () => {
    setShowForm(null);
    setEditing(null);
    setForm({ title: '', chapter: '' });
    setSummaryFileInput(null);
  };

  const handleSubmit = async (e, subjectValue) => {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.append('subject', subjectValue);
    formData.append('title', form.title);
    formData.append('chapter', Number(form.chapter));
    formData.append('serie', JSON.stringify([serie]));
    if (summaryFileInput) formData.append('summaryFile', summaryFileInput);

    try {
      if (editing) {
        await api.put(`/admin/courses/${editing}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Cours mis a jour avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      } else {
        await api.post('/admin/courses', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Cours cree avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      }
      closeForm();
      fetchCourses();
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
      await api.delete(`/admin/courses/${id}`);
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Chapitre supprime avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      fetchCourses();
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
        <h1 className="text-2xl font-bold text-gray-900">Cours - Serie {serie}</h1>
        <p className="text-gray-500 mt-1">
          {courses.length} cours au total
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

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="space-y-4">
          {SUBJECTS.map((subject) => {
            const Icon = subject.icon;
            const subjectCourses = getSubjectCourses(subject.value);
            const isExpanded = expandedSubject === subject.value;
            const isFormOpen = showForm === subject.value;

            return (
              <div key={subject.value} className="space-y-0">
                {/* Subject Card */}
                <Card
                  className={`p-5 cursor-pointer transition-all duration-200 border-2 ${
                    isExpanded
                      ? `${subject.border} ${subject.bg}`
                      : 'border-transparent hover:border-gray-200'
                  }`}
                  onClick={() => toggleSubject(subject.value)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${subject.iconBg} flex items-center justify-center`}>
                        <Icon className={`text-xl ${subject.text}`} />
                      </div>
                      <div>
                        <h2 className={`text-lg font-semibold ${isExpanded ? subject.text : 'text-gray-900'}`}>
                          {subject.label}
                        </h2>
                        <p className="text-sm text-gray-500">
                          {subjectCourses.length} chapitre{subjectCourses.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                      <FaChevronDown className={`text-sm ${isExpanded ? subject.text : 'text-gray-400'}`} />
                    </div>
                  </div>
                </Card>

                {/* Expanded Section */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? 'max-h-[2000px] opacity-100 mt-2' : 'max-h-0 opacity-0'
                  }`}
                >
                  <Card className="p-5 border border-gray-100">
                    {/* Add Chapter Button */}
                    <div className="flex justify-end mb-4">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isFormOpen && !editing) {
                            closeForm();
                          } else {
                            openCreate(subject.value);
                          }
                        }}
                      >
                        {isFormOpen && !editing ? (
                          <>
                            <FaTimes className="text-sm" />
                            Annuler
                          </>
                        ) : (
                          <>
                            <FaPlus className="text-sm" />
                            Ajouter un chapitre
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Form */}
                    {isFormOpen && (
                      <Card className={`p-5 mb-4 ${subject.bg} border ${subject.border}`}>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className={`text-base font-semibold ${subject.text}`}>
                            {editing ? 'Modifier le chapitre' : 'Nouveau chapitre'}
                          </h3>
                          <button onClick={closeForm} className="text-gray-400 hover:text-gray-600">
                            <FaTimes className="text-lg" />
                          </button>
                        </div>

                        <form onSubmit={(e) => handleSubmit(e, subject.value)} className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Title */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                              <input
                                type="text"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
                                placeholder="Ex: Les suites numeriques"
                                required
                              />
                            </div>

                            {/* Chapter Number */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Numero du chapitre (position)</label>
                              <input
                                type="number"
                                value={form.chapter}
                                onChange={(e) => setForm({ ...form, chapter: e.target.value })}
                                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
                                placeholder="Ex: 1"
                                required
                                min="1"
                              />
                            </div>
                          </div>

                          {/* Summary File Upload */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Résumé du cours (PDF ou Image)</label>
                            <label className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 cursor-pointer transition-colors text-sm text-gray-600 hover:text-emerald-600 bg-white">
                              <FaPlus className="text-sm" />
                              {summaryFileInput ? summaryFileInput.name : 'Choisir un fichier PDF ou image'}
                              <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png,.webp"
                                className="hidden"
                                onChange={(e) => setSummaryFileInput(e.target.files[0] || null)}
                              />
                            </label>
                            {summaryFileInput && (
                              <button type="button" onClick={() => setSummaryFileInput(null)} className="text-xs text-red-500 mt-1 hover:text-red-700">
                                Retirer le fichier
                              </button>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex gap-3 pt-2">
                            <Button type="submit" loading={saving} size="sm">
                              {editing ? 'Mettre a jour' : 'Creer le chapitre'}
                            </Button>
                            <Button type="button" variant="outline" size="sm" onClick={closeForm}>
                              Annuler
                            </Button>
                          </div>
                        </form>
                      </Card>
                    )}

                    {/* Chapters Table */}
                    {subjectCourses.length > 0 ? (
                      <div className="overflow-hidden rounded-xl border border-gray-200">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                              <th className="text-left py-3 px-4 font-medium text-gray-500 w-20">N°</th>
                              <th className="text-left py-3 px-4 font-medium text-gray-500">Titre</th>
                              <th className="text-right py-3 px-4 font-medium text-gray-500 w-28">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {subjectCourses.map((course) => (
                              <tr key={course._id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                                <td className="py-3 px-4">
                                  <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${subject.iconBg} ${subject.text} text-sm font-bold`}>
                                    {course.chapter}
                                  </span>
                                </td>
                                <td className="py-3 px-4 font-medium text-gray-900">{course.title}</td>
                                <td className="py-3 px-4">
                                  <div className="flex items-center justify-end gap-1">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        openEdit(course);
                                      }}
                                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                      title="Modifier"
                                    >
                                      <FaEdit />
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(course._id);
                                      }}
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
                    ) : (
                      <div className="text-center py-8 text-gray-400">
                        Aucun chapitre pour cette matiere. Commencez par en ajouter un.
                      </div>
                    )}
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
