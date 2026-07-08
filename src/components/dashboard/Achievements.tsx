'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { 
  Award, Zap, Target, FolderGit, Lock, Sparkles,
  Trophy, BookOpen, Calculator, TrendingUp, Shield 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Achievements: React.FC = () => {
  const { achievements } = useDashboard();

  const getIcon = (iconName: string, unlocked: boolean) => {
    const baseClass = `w-6 h-6 transition-transform duration-300`;
    if (!unlocked) return <Lock className={`${baseClass} text-muted-foreground/60`} />;

    switch (iconName) {
      case 'Award':
        return <Award className={`${baseClass} text-emerald-600 dark:text-emerald-400 group-hover:rotate-6`} />;
      case 'Zap':
        return <Zap className={`${baseClass} text-orange-500 fill-orange-500/20 group-hover:scale-110`} />;
      case 'Target':
        return <Target className={`${baseClass} text-amber-500 group-hover:scale-105`} />;
      case 'FolderGit':
        return <FolderGit className={`${baseClass} text-blue-500 group-hover:rotate-[-6deg]`} />;
      case 'Trophy':
        return <Trophy className={`${baseClass} text-yellow-500 fill-yellow-500/10 group-hover:scale-110`} />;
      case 'BookOpen':
        return <BookOpen className={`${baseClass} text-emerald-600 dark:text-emerald-400 group-hover:-translate-y-0.5`} />;
      case 'Calculator':
        return <Calculator className={`${baseClass} text-violet-500 group-hover:scale-105`} />;
      case 'TrendingUp':
        return <TrendingUp className={`${baseClass} text-indigo-500 group-hover:translate-x-0.5`} />;
      case 'Shield':
        return <Shield className={`${baseClass} text-blue-600 dark:text-blue-400 group-hover:scale-105`} />;
      default:
        return <Award className={`${baseClass} text-emerald-600`} />;
    }
  };

  const getBadgeBg = (iconName: string, unlocked: boolean) => {
    if (!unlocked) return 'bg-slate-50 dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-800 opacity-60';
    
    switch (iconName) {
      case 'Award':
        return 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40 text-emerald-600';
      case 'Zap':
        return 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-900/40 text-orange-600';
      case 'Target':
        return 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40 text-amber-600';
      case 'FolderGit':
        return 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/40 text-blue-600';
      case 'Trophy':
        return 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-900/40 text-yellow-600';
      case 'BookOpen':
        return 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40 text-emerald-600';
      case 'Calculator':
        return 'bg-violet-50 dark:bg-violet-950/20 border-violet-200 dark:border-violet-900/40 text-violet-600';
      case 'TrendingUp':
        return 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/40 text-indigo-600';
      case 'Shield':
        return 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/40 text-blue-600';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-600';
    }
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-500" />
          Achievements & Badges
        </span>
        <button className="text-xs text-primary hover:text-primary-hover font-bold transition-colors">
          View all
        </button>
      </div>

      {/* Badges List */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {achievements.slice(0, 8).map((badge, idx) => {
          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className={`border p-4.5 rounded-custom flex flex-col items-center text-center gap-3 relative overflow-hidden group transition-all duration-300
                ${badge.unlocked 
                  ? 'bg-card border-border shadow-sm hover:shadow-soft hover:border-primary/20' 
                  : 'bg-slate-50/50 dark:bg-slate-900/20 border-border dark:border-slate-800/80'}`}
            >
              {/* Unlocked Sparkle background */}
              {badge.unlocked && (
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                </div>
              )}

              {/* Badge Circular frame */}
              <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-105
                ${getBadgeBg(badge.icon, badge.unlocked)}`}
              >
                {getIcon(badge.icon, badge.unlocked)}
              </div>

              {/* Title & Desc */}
              <div className="space-y-1 font-sans">
                <span className={`text-xs font-extrabold block
                  ${badge.unlocked ? 'text-foreground' : 'text-muted-foreground'}`}
                >
                  {badge.name}
                </span>
                <span className="text-[9px] text-muted font-medium block leading-normal max-w-[120px] mx-auto">
                  {badge.description}
                </span>
              </div>

              {/* Unlock Date Badge */}
              {badge.unlocked && badge.date && (
                <span className="text-[8px] bg-slate-100 dark:bg-slate-800 text-muted px-2 py-0.5 rounded-full font-bold">
                  Unlocked {badge.date}
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
