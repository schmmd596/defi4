'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { FaBars, FaBell } from 'react-icons/fa';
import api from '@/lib/api';

export default function Topbar({ onMenuToggle }) {
  const { user } = useAuth();
  const router = useRouter();
  const [notificationCount, setNotificationCount] = useState(0);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await api.get('/revision');
        const entries = data?.plan?.entries || data?.entries || [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dueCount = entries.filter((e) => {
          if (e.done) return false;
          const entryDate = new Date(e.date);
          entryDate.setHours(0, 0, 0, 0);
          return entryDate <= today;
        }).length;
        setNotificationCount(dueCount);
      } catch {
        setNotificationCount(0);
      }
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600 shadow-md">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200"
          >
            <FaBars className="text-base" />
          </button>
          <div className="hidden lg:block">
            <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
              <span className="text-white font-bold text-sm">B</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <button
            onClick={() => router.push('/revision')}
            className="relative p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
            title="Voir les taches"
          >
            <FaBell className="text-base" />
            {notificationCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 min-w-[18px] min-h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-emerald-600 animate-pulse-soft">
                {notificationCount}
              </span>
            )}
          </button>

          <div className="hidden sm:block text-right">
            <p className="text-xs font-medium text-white">{user?.name}</p>
            {user?.serie && <p className="text-[10px] text-white/60">Serie {user.serie}</p>}
          </div>
          <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-sm">
            <span className="text-white font-semibold text-xs">{initials}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
