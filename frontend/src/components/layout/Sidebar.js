'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  FaHome,
  FaBook,
  FaPencilAlt,
  FaFileAlt,
  FaRobot,
  FaCalendarAlt,
  FaUser,
  FaSignOutAlt,
  FaTimes,
  FaChartBar,
  FaListOl,
  FaUsers,
  FaBookOpen,
} from 'react-icons/fa';

const mainNavItems = [
  { href: '/dashboard', label: 'Tableau de bord', icon: FaHome },
  { href: '/courses', label: 'Cours', icon: FaBook },
  { href: '/exercises', label: 'Exercices', icon: FaPencilAlt },
  { href: '/annales', label: 'Annales', icon: FaFileAlt },
  { href: '/library', label: 'Bibliotheque', icon: FaBookOpen },
];

const toolNavItems = [
  { href: '/assistant', label: 'Assistant IA', icon: FaRobot },
  { href: '/revision', label: 'Planning', icon: FaCalendarAlt },
  { href: '/profile', label: 'Profil', icon: FaUser },
];

const adminContentItems = [
  { href: '/admin', label: 'Dashboard', icon: FaChartBar },
  { href: '/admin/courses?serie=C', label: 'Cours Série C', icon: FaBook },
  { href: '/admin/courses?serie=D', label: 'Cours Série D', icon: FaBook },
  { href: '/admin/exercises?type=qcm', label: 'Exercices QCM', icon: FaListOl },
  { href: '/admin/exercises?type=structured', label: 'Exercices Questions', icon: FaPencilAlt },
  { href: '/admin/annales?serie=C', label: 'Annales Série C', icon: FaFileAlt },
  { href: '/admin/annales?serie=D', label: 'Annales Série D', icon: FaFileAlt },
];

const adminUserItems = [
  { href: '/library', label: 'Bibliotheque', icon: FaBookOpen },
  { href: '/admin/users', label: 'Utilisateurs', icon: FaUsers },
];

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { logout, user } = useAuth();

  const isAdmin = user?.role === 'admin';

  const isItemActive = (itemHref) => {
    const [itemPath, itemQuery] = itemHref.split('?');
    if (pathname !== itemPath && !pathname.startsWith(itemPath + '/')) return false;
    if (!itemQuery) {
      // For /admin exact match only (not /admin/courses etc.)
      if (itemPath === '/admin') return pathname === '/admin';
      return true;
    }
    const params = new URLSearchParams(itemQuery);
    for (const [key, value] of params.entries()) {
      if (searchParams.get(key) !== value) return false;
    }
    return true;
  };

  const renderNavItem = (item) => {
    const Icon = item.icon;
    const isActive = isAdmin ? isItemActive(item.href) : (pathname === item.href || pathname.startsWith(item.href + '/'));
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onClose}
        className={`
          flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
          transition-all duration-300 group
          ${
            isActive
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-200'
              : 'text-gray-500 hover:bg-emerald-50 hover:text-gray-800'
          }
        `}
      >
        <Icon className={`text-base transition-colors duration-300 ${
          isActive ? 'text-white' : 'text-emerald-500 group-hover:text-emerald-600'
        }`} />
        <span className="text-sm">{item.label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-100 z-50
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          shadow-xl lg:shadow-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100/80">
            <Link href={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-200">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-lg font-bold text-gradient from-emerald-600 to-teal-600">
                BacPrep
              </span>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 overflow-y-auto scrollbar-thin">
            {isAdmin ? (
              <>
                {/* Admin content section */}
                <div className="mb-1">
                  <p className="px-3 mb-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                    Gestion du contenu
                  </p>
                  <div className="space-y-1">
                    {adminContentItems.map(renderNavItem)}
                  </div>
                </div>

                {/* Separator */}
                <div className="my-3 mx-3 border-t border-gray-100"></div>

                {/* Admin users section */}
                <div>
                  <p className="px-3 mb-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                    Gestion des utilisateurs
                  </p>
                  <div className="space-y-1">
                    {adminUserItems.map(renderNavItem)}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Main section */}
                <div className="mb-1">
                  <p className="px-3 mb-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                    Principal
                  </p>
                  <div className="space-y-1">
                    {mainNavItems.map(renderNavItem)}
                  </div>
                </div>

                {/* Separator */}
                <div className="my-3 mx-3 border-t border-gray-100"></div>

                {/* Tools section */}
                <div>
                  <p className="px-3 mb-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                    Outils
                  </p>
                  <div className="space-y-1">
                    {toolNavItems.map(renderNavItem)}
                  </div>
                </div>
              </>
            )}
          </nav>

          {/* Logout */}
          <div className="px-3 py-3 border-t border-gray-100">
            <button
              onClick={logout}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-300 w-full group"
            >
              <FaSignOutAlt className="text-base text-red-400 group-hover:text-red-500 transition-colors" />
              <span className="text-sm">Se deconnecter</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
