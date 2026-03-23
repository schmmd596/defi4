'use client';

import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
  isBefore,
  startOfDay,
  startOfWeek,
  endOfWeek,
} from 'date-fns';
import { fr } from 'date-fns/locale';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { SUBJECTS } from '@/lib/constants';
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaTimes,
  FaCheck,
  FaTrash,
  FaCalendarAlt,
  FaClock,
} from 'react-icons/fa';

export default function RevisionPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formSubject, setFormSubject] = useState('maths');
  const [formDescription, setFormDescription] = useState('');
  const [formTime, setFormTime] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Prolonger modal state
  const [showProlongerModal, setShowProlongerModal] = useState(false);
  const [prolongerEntry, setProlongerEntry] = useState(null);
  const [prolongerDate, setProlongerDate] = useState('');
  const [prolongerTime, setProlongerTime] = useState('');
  const [prolongerSubmitting, setProlongerSubmitting] = useState(false);

  const fetchEntries = async () => {
    try {
      const { data } = await api.get('/revision');
      const planEntries = data?.plan?.entries || data?.entries || (Array.isArray(data) ? data : []);
      setEntries(planEntries);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const dayNames = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  const getEntriesForDate = (date) => {
    return entries.filter((e) => {
      const entryDate = new Date(e.date);
      return isSameDay(entryDate, date);
    });
  };

  const isOverdue = (entry) => {
    return !entry.done && isBefore(new Date(entry.date), startOfDay(new Date()));
  };

  const handleAddEntry = async (e) => {
    e.preventDefault();
    if (!selectedDate) return;
    setSubmitting(true);
    try {
      const payload = {
        subject: formSubject,
        date: selectedDate.toISOString(),
      };
      if (formTime) payload.time = formTime;
      if (formDescription.trim()) payload.description = formDescription.trim();

      await api.post('/revision', payload);
      await fetchEntries();
      setShowModal(false);
      setFormDescription('');
      setFormTime('');
    } catch {
      // ignore
    } finally {
      setSubmitting(false);
    }
  };

  const toggleEntry = async (entryId) => {
    const entry = entries.find((e) => (e._id || e.id) === entryId);
    if (!entry) return;
    const newDone = !entry.done;
    try {
      await api.put(`/revision/${entryId}`, { done: newDone });
      await fetchEntries();
    } catch {
      // ignore
    }
  };

  const deleteEntry = async (entryId) => {
    try {
      await api.delete(`/revision/${entryId}`);
      await fetchEntries();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur lors de la suppression.';
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: msg, showConfirmButton: false, timer: 3000, timerProgressBar: true });
    }
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setFormSubject('maths');
    setFormDescription('');
    setFormTime('');
    setShowModal(true);
  };

  const openProlonger = (entry) => {
    setProlongerEntry(entry);
    setProlongerDate(format(new Date(entry.date), 'yyyy-MM-dd'));
    setProlongerTime(entry.time || '');
    setShowProlongerModal(true);
  };

  const handleProlonger = async (e) => {
    e.preventDefault();
    if (!prolongerEntry || !prolongerDate) return;
    setProlongerSubmitting(true);
    try {
      const entryId = prolongerEntry._id || prolongerEntry.id;
      const payload = {
        date: new Date(prolongerDate).toISOString(),
      };
      if (prolongerTime) {
        payload.time = prolongerTime;
      } else {
        payload.time = null;
      }
      await api.put(`/revision/${entryId}`, payload);
      await fetchEntries();
      setShowProlongerModal(false);
      setProlongerEntry(null);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur lors de la mise à jour.';
      Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: msg, showConfirmButton: false, timer: 3000, timerProgressBar: true });
    } finally {
      setProlongerSubmitting(false);
    }
  };

  // Show all entries sorted by date for the sidebar
  const allEntriesSorted = [...entries]
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Planning de revision</h1>
        <p className="text-gray-500 mt-2">Organise tes revisions jour par jour.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2 p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <FaChevronLeft />
            </button>
            <h2 className="text-lg font-bold text-gray-900 capitalize">
              {format(currentMonth, 'MMMM yyyy', { locale: fr })}
            </h2>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayNames.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-gray-400 py-2">
                {d}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, i) => {
              const dayEntries = getEntriesForDate(day);
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const today = isToday(day);

              return (
                <button
                  key={i}
                  onClick={() => handleDateClick(day)}
                  className={`
                    relative p-2 min-h-[4rem] rounded-xl text-sm transition-all
                    ${isCurrentMonth ? 'text-gray-900 hover:bg-gray-50' : 'text-gray-300'}
                    ${today ? 'bg-primary-50 font-bold ring-2 ring-primary-200' : ''}
                  `}
                >
                  <span className="block text-center">{format(day, 'd')}</span>
                  {dayEntries.length > 0 && (
                    <div className="flex justify-center gap-0.5 mt-1 flex-wrap">
                      {dayEntries.slice(0, 3).map((entry, j) => {
                        const subjectInfo = SUBJECTS[entry.subject];
                        const dotColor = entry.done
                          ? 'bg-gray-300'
                          : subjectInfo?.color === 'blue'
                          ? 'bg-blue-500'
                          : subjectInfo?.color === 'purple'
                          ? 'bg-purple-500'
                          : 'bg-green-500';
                        return (
                          <span key={j} className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                        );
                      })}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Task List */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-6">
            <FaCalendarAlt className="text-primary-600" />
            Toutes les taches
          </h2>
          {allEntriesSorted.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <FaCalendarAlt className="text-3xl mx-auto mb-3 text-gray-300" />
              <p className="text-sm">Aucune tache prevue.</p>
              <p className="text-xs mt-1">Clique sur une date pour ajouter.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[32rem] overflow-y-auto">
              {allEntriesSorted.map((entry) => {
                const subjectInfo = SUBJECTS[entry.subject];
                const entryId = entry._id || entry.id;
                const overdue = isOverdue(entry);

                return (
                  <div
                    key={entryId}
                    className={`p-3 rounded-xl border transition-all ${
                      entry.done
                        ? 'bg-green-50 border-green-200'
                        : overdue
                        ? 'bg-orange-50 border-orange-300'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleEntry(entryId)}
                        className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                          entry.done
                            ? 'bg-green-600 border-green-600 text-white'
                            : 'border-gray-300 hover:border-primary-400'
                        }`}
                      >
                        {entry.done && <FaCheck className="text-[10px]" />}
                      </button>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {entry.description ? (
                          <p
                            className={`text-sm font-medium ${
                              entry.done
                                ? 'line-through text-green-700'
                                : overdue
                                ? 'text-orange-800'
                                : 'text-gray-900'
                            }`}
                          >
                            {entry.description}
                          </p>
                        ) : null}
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          {subjectInfo && (
                            <span className={`text-xs px-2 py-0.5 rounded-full ${subjectInfo.badge}`}>
                              {subjectInfo.name}
                            </span>
                          )}
                          <span
                            className={`text-xs ${
                              overdue ? 'text-orange-600 font-semibold' : 'text-gray-400'
                            }`}
                          >
                            {format(new Date(entry.date), 'd MMM yyyy', { locale: fr })}
                          </span>
                          {entry.time && (
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                              <FaClock className="text-[9px]" />
                              {entry.time}
                            </span>
                          )}
                          {overdue && (
                            <span className="text-xs text-orange-600 font-semibold">
                              En retard
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    {!entry.done && (
                      <div className="flex items-center gap-2 mt-2 ml-8">
                        <button
                          onClick={() => openProlonger(entry)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors font-medium"
                        >
                          Prolonger
                        </button>
                        <button
                          onClick={() => deleteEntry(entryId)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors font-medium flex items-center gap-1"
                        >
                          <FaTrash className="text-[9px]" />
                          Supprimer
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>

      {/* Add Task Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} maxWidth="max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Ajouter une tache</h3>
          <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <FaTimes />
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          {selectedDate && format(selectedDate, 'EEEE d MMMM yyyy', { locale: fr })}
        </p>
        <form onSubmit={handleAddEntry} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Matiere</label>
            <select value={formSubject} onChange={(e) => setFormSubject(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white text-gray-700">
              {Object.entries(SUBJECTS).map(([key, s]) => (
                <option key={key} value={key}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Heure (optionnel)</label>
            <input type="time" value={formTime} onChange={(e) => setFormTime(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white text-gray-700" placeholder="HH:MM" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description (optionnel)</label>
            <textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-gray-900 resize-none" placeholder="Ex: Reviser le chapitre 3" rows={3} />
          </div>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1" size="md">Annuler</Button>
            <Button type="submit" loading={submitting} className="flex-1" size="md"><FaPlus className="text-sm" /> Ajouter</Button>
          </div>
        </form>
      </Modal>

      {/* Prolonger Modal */}
      <Modal open={showProlongerModal && !!prolongerEntry} onClose={() => { setShowProlongerModal(false); setProlongerEntry(null); }} maxWidth="max-w-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Prolonger la tache</h3>
          <button onClick={() => { setShowProlongerModal(false); setProlongerEntry(null); }} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <FaTimes />
          </button>
        </div>
        {prolongerEntry?.description && (
          <p className="text-sm text-gray-500 mb-4">{prolongerEntry.description}</p>
        )}
        <form onSubmit={handleProlonger} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nouvelle date</label>
            <input type="date" value={prolongerDate} onChange={(e) => setProlongerDate(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-gray-900" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nouvelle heure (optionnel)</label>
            <input type="time" value={prolongerTime} onChange={(e) => setProlongerTime(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white text-gray-700" placeholder="HH:MM" />
          </div>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => { setShowProlongerModal(false); setProlongerEntry(null); }} className="flex-1" size="md">Annuler</Button>
            <Button type="submit" loading={prolongerSubmitting} className="flex-1" size="md">Confirmer</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
