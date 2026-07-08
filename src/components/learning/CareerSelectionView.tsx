'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { careersData, Career } from '@/data/careers';
import { 
  FileSpreadsheet, Calculator, BarChart3, Briefcase, 
  Package, Receipt, LineChart, GraduationCap, Shield, Sparkles 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const CareerSelectionView: React.FC = () => {
  const { selectCareer } = useDashboard();

  const getCareerIcon = (iconName: string) => {
    const baseClass = "w-6 h-6 shrink-0";
    switch (iconName) {
      case 'FileSpreadsheet':
        return <FileSpreadsheet className={`${baseClass} text-emerald-600 dark:text-emerald-400`} />;
      case 'Calculator':
        return <Calculator className={`${baseClass} text-indigo-600 dark:text-indigo-400`} />;
      case 'BarChart3':
        return <BarChart3 className={`${baseClass} text-blue-600 dark:text-blue-400`} />;
      case 'Briefcase':
        return <Briefcase className={`${baseClass} text-emerald-600 dark:text-emerald-400`} />;
      case 'Package':
        return <Package className={`${baseClass} text-amber-600 dark:text-amber-400`} />;
      case 'Receipt':
        return <Receipt className={`${baseClass} text-rose-600 dark:text-rose-400`} />;
      case 'LineChart':
        return <LineChart className={`${baseClass} text-purple-600 dark:text-purple-400`} />;
      case 'GraduationCap':
        return <GraduationCap className={`${baseClass} text-cyan-600 dark:text-cyan-400`} />;
      case 'Shield':
        return <Shield className={`${baseClass} text-yellow-600 dark:text-yellow-400`} />;
      default:
        return <FileSpreadsheet className={`${baseClass} text-emerald-600`} />;
    }
  };

  const getSkillBadgeColor = (level: string) => {
    switch (level) {
      case 'Basic':
        return 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/30';
      case 'Intermediate':
        return 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/30';
      case 'Advanced':
        return 'bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900/30';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      <div className="max-w-6xl w-full space-y-8 text-center">
        {/* Title Header */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Path Excel Career Guidance</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
            Choose Your Career Goal
          </h1>
          <p className="text-sm text-muted font-medium leading-relaxed">
            We'll build a personalized Excel learning path for you, tailoring lesson plans and practice banks to land your dream job.
          </p>
        </div>

        {/* 9 Career Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careersData.map((career, idx) => (
            <motion.div
              key={career.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card text-card-foreground border border-border p-6 rounded-custom shadow-soft hover:shadow-soft-lg hover:border-primary/20 hover:scale-[1.01] transition-all flex flex-col justify-between text-left gap-5"
            >
              {/* Card Header details */}
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border flex items-center justify-center shrink-0">
                  {getCareerIcon(career.iconName)}
                </div>
                <div className="flex flex-col gap-1 items-end shrink-0">
                  <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full border ${getSkillBadgeColor(career.skillLevel)}`}>
                    {career.skillLevel} Skill
                  </span>
                  <span className="text-[10px] text-muted font-bold mt-0.5">
                    ⏱️ {career.timeEstimate}
                  </span>
                </div>
              </div>

              {/* Title & Desc */}
              <div className="space-y-1.5 flex-1">
                <h3 className="text-sm font-extrabold text-foreground tracking-tight">
                  {career.name}
                </h3>
                <p className="text-xs text-muted leading-relaxed font-medium">
                  {career.description}
                </p>
              </div>

              {/* CTA Action button */}
              <button
                onClick={() => selectCareer(career.id)}
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-2.5 px-4 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] cursor-pointer text-center"
              >
                Start Journey
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
