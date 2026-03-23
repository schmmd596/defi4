'use client';

import Link from 'next/link';
import { SUBJECTS } from '@/lib/constants';
import { FaCalculator, FaAtom, FaLeaf, FaArrowRight } from 'react-icons/fa';

const subjectIcons = {
  maths: FaCalculator,
  physique: FaAtom,
  'sciences-naturelles': FaLeaf,
};

const subjectGradients = {
  maths: 'from-blue-500 to-indigo-600',
  physique: 'from-purple-500 to-pink-600',
  'sciences-naturelles': 'from-emerald-500 to-teal-600',
};

const subjectDescriptions = {
  maths: 'Analyse, algebre, geometrie, probabilites et statistiques pour le baccalaureat.',
  physique: 'Mecanique, electricite, optique, ondes et physique moderne.',
  'sciences-naturelles': 'Biologie cellulaire, genetique, ecologie et geologie.',
};

export default function CoursesPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Cours</h1>
        <p className="text-sm text-gray-500 mt-1">Choisis une matiere pour acceder aux cours.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {Object.entries(SUBJECTS).map(([key, subject], i) => {
          const Icon = subjectIcons[key];
          const gradient = subjectGradients[key];
          const description = subjectDescriptions[key];
          return (
            <Link key={key} href={`/courses/${key}`}>
              <div className={`animate-fade-in stagger-${i + 1} group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-transparent`}>
                {/* Gradient Header */}
                <div className={`h-36 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/5"></div>
                  <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                  <Icon className="text-4xl text-white/90 group-hover:scale-125 transition-transform duration-500" />
                </div>
                {/* Content */}
                <div className="p-5">
                  <h2 className="text-base font-bold text-gray-900 mb-1.5">{subject.name}</h2>
                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                    {description}
                  </p>
                  <span className={`inline-flex items-center gap-2 text-emerald-600 font-semibold text-xs group-hover:gap-3 transition-all duration-300`}>
                    Voir les cours <FaArrowRight className="text-[10px]" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
