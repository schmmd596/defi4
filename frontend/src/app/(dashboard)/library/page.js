'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import Modal from '@/components/ui/Modal';
import { FaPlus, FaTimes, FaTrash, FaDownload, FaExternalLinkAlt, FaBook, FaFilePdf, FaImage } from 'react-icons/fa';
import Swal from 'sweetalert2';

const SUBJECTS = [
  { value: '', label: 'Tous' },
  { value: 'maths', label: 'Mathematiques' },
  { value: 'physique', label: 'Physique' },
  { value: 'sciences-naturelles', label: 'Sciences Naturelles' },
  { value: 'general', label: 'General' },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5001';

export default function LibraryPage() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterSubject, setFilterSubject] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', subject: 'general' });
  const [fileInput, setFileInput] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchBooks = async () => {
    try {
      const url = filterSubject ? `/books?subject=${filterSubject}` : '/books';
      const { data } = await api.get(url);
      setBooks(data.books || []);
    } catch {
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [filterSubject]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!fileInput) return;
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('subject', form.subject);
      formData.append('file', fileInput);
      await api.post('/books', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setShowModal(false);
      setForm({ title: '', description: '', subject: 'general' });
      setFileInput(null);
      await fetchBooks();
    } catch {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'Erreur lors de l\'ajout du livre.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Supprimer ce livre ?',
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
      await api.delete(`/books/${id}`);
      await fetchBooks();
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Livre supprime avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    } catch (err) {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: err?.response?.data?.message || 'Erreur lors de la suppression.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    }
  };

  const canDelete = (book) => {
    if (user?.role === 'admin') return true;
    return book.createdBy?._id === user?.id;
  };

  const getSubjectLabel = (val) => SUBJECTS.find((s) => s.value === val)?.label || val;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bibliotheque</h1>
          <p className="text-sm text-gray-500">{books.length} livre{books.length > 1 ? 's' : ''} disponible{books.length > 1 ? 's' : ''}</p>
        </div>
        <Button onClick={() => setShowModal(true)} size="sm">
          <FaPlus className="text-xs" /> Ajouter un livre
        </Button>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3 mb-6">
        {SUBJECTS.map((s) => (
          <button
            key={s.value}
            onClick={() => setFilterSubject(s.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filterSubject === s.value
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-gray-600 hover:bg-emerald-50 border border-gray-200'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      {books.length === 0 ? (
        <Card className="p-12 text-center">
          <FaBook className="text-4xl text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Aucun livre disponible.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <Card key={book._id} className="p-5 hover:shadow-md transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  {book.fileType === 'pdf' ? (
                    <FaFilePdf className="text-emerald-600" />
                  ) : (
                    <FaImage className="text-emerald-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-sm truncate">{book.title}</h3>
                  <span className="text-xs text-emerald-600 font-medium">{getSubjectLabel(book.subject)}</span>
                </div>
              </div>

              {book.description && (
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{book.description}</p>
              )}

              <div className="text-xs text-gray-400 mb-3">
                Par {book.createdBy?.name || 'Inconnu'} - {new Date(book.createdAt).toLocaleDateString('fr-FR')}
              </div>

              <div className="flex gap-2">
                <a
                  href={`${API_BASE}${book.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-colors"
                >
                  <FaExternalLinkAlt className="text-[10px]" /> Consulter
                </a>
                <a
                  href={`${API_BASE}${book.file}`}
                  download
                  className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-100 transition-colors"
                >
                  <FaDownload className="text-[10px]" />
                </a>
                {canDelete(book) && (
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-500 rounded-lg text-xs hover:bg-red-100 transition-colors"
                  >
                    <FaTrash className="text-[10px]" />
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Book Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-gray-900">Ajouter un livre</h2>
          <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              required
              placeholder="Ex: Cours complet d'algebre"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description (optionnel)</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={2}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
              placeholder="Breve description du contenu..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Matiere</label>
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="general">General</option>
              <option value="maths">Mathematiques</option>
              <option value="physique">Physique</option>
              <option value="sciences-naturelles">Sciences Naturelles</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fichier (PDF ou Image) *</label>
            <label className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 cursor-pointer transition-colors text-sm text-gray-600 hover:text-emerald-600">
              <FaPlus className="text-sm" />
              {fileInput ? fileInput.name : 'Choisir un fichier'}
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={(e) => setFileInput(e.target.files[0] || null)}
                required
              />
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving} className="flex-1">
              Ajouter
            </Button>
            <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">
              Annuler
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
