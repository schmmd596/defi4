'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import Swal from 'sweetalert2';

const emptyUser = {
  name: '',
  email: '',
  password: '',
  role: 'student',
  serie: 'C',
};

export default function AdminUsers() {
  const { user: currentUser, loading: authLoading } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyUser);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!authLoading && (!currentUser || currentUser.role !== 'admin')) {
      router.push('/dashboard');
    }
  }, [currentUser, authLoading, router]);

  useEffect(() => {
    if (currentUser?.role === 'admin') fetchUsers();
  }, [currentUser]);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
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

  const openCreate = () => {
    setEditing(null);
    setForm(emptyUser);
    setShowForm(true);
  };

  const openEdit = (u) => {
    setEditing(u._id);
    setForm({
      name: u.name,
      email: u.email,
      password: '',
      role: u.role,
      serie: u.serie || '',
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm(emptyUser);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      email: form.email,
      role: form.role,
    };

    if (form.role === 'student') {
      payload.serie = form.serie;
    } else {
      payload.serie = null;
    }

    if (form.password) {
      payload.password = form.password;
    }

    try {
      if (editing) {
        await api.put(`/admin/users/${editing}`, payload);
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Utilisateur mis a jour avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      } else {
        if (!form.password) {
          Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'Le mot de passe est requis pour un nouvel utilisateur.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
          setSaving(false);
          return;
        }
        await api.post('/admin/users', payload);
        Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Utilisateur cree avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      }
      closeForm();
      fetchUsers();
    } catch (error) {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: error.response?.data?.message || 'Erreur lors de la sauvegarde.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (currentUser?._id === id) {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'Vous ne pouvez pas supprimer votre propre compte.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      return;
    }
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
      await api.delete(`/admin/users/${id}`);
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'Utilisateur supprime avec succes.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
      fetchUsers();
    } catch (error) {
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: error.response?.data?.message || 'Erreur lors de la suppression.', showConfirmButton: false, timer: 3000, timerProgressBar: true });
    }
  };

  if (authLoading || !currentUser || currentUser.role !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Utilisateurs</h1>
          <p className="text-gray-500 mt-1">{users.length} utilisateurs au total</p>
        </div>
        <Button onClick={openCreate} size="sm">
          <FaPlus className="text-sm" />
          Ajouter un utilisateur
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
              {editing ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
            </h2>
            <button onClick={closeForm} className="text-gray-400 hover:text-gray-600">
              <FaTimes className="text-lg" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                  minLength={2}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mot de passe {editing ? '(laisser vide pour ne pas changer)' : ''}
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required={!editing}
                  minLength={4}
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                >
                  <option value="student">Étudiant</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>

              {/* Serie - hidden for admin */}
              {form.role !== 'admin' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Série</label>
                  <select
                    value={form.serie}
                    onChange={(e) => setForm({ ...form, serie: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                  >
                    <option value="C">Série C</option>
                    <option value="D">Série D</option>
                  </select>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving} size="sm">
                {editing ? 'Mettre à jour' : 'Créer l\'utilisateur'}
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
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Nom</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Email</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Rôle</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Série</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Date d'inscription</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isSelf = currentUser?._id === u._id;
                  return (
                    <tr key={u._id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{u.name}</td>
                      <td className="py-3 px-4 text-gray-600">{u.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            u.role === 'admin'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          {u.role === 'admin' ? 'Administrateur' : 'Étudiant'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {u.serie ? (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                            {u.serie}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-gray-500">
                        {new Date(u.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(u)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Modifier"
                          >
                            <FaEdit />
                          </button>
                          <div className="relative group">
                            <button
                              onClick={() => handleDelete(u._id)}
                              className={`p-2 rounded-lg transition-colors ${
                                isSelf
                                  ? 'text-gray-300 cursor-not-allowed'
                                  : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                              }`}
                              disabled={isSelf}
                              title={isSelf ? 'Vous ne pouvez pas supprimer votre propre compte' : 'Supprimer'}
                            >
                              <FaTrash />
                            </button>
                            {isSelf && (
                              <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block z-10">
                                <div className="bg-gray-800 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                                  Vous ne pouvez pas supprimer votre propre compte
                                  <div className="absolute top-full right-3 w-2 h-2 bg-gray-800 transform rotate-45 -translate-y-1"></div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400">
                      Aucun utilisateur pour le moment.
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
