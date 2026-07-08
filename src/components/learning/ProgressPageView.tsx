'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { 
  Award, Zap, Trophy, BookOpen, CheckCircle, 
  TrendingUp, Download, Eye, ExternalLink, Lock, Sparkles 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ProgressPageView: React.FC = () => {
  const { 
    user, 
    completedLessonIds, 
    completedModuleIds, 
    learningPercentage,
    achievements 
  } = useDashboard();

  // Retrieve user level number
  const levelMatch = user.level.match(/Level\s+(\d+)/);
  const userLevel = levelMatch ? parseInt(levelMatch[1]) : 1;

  // Mock certificate items
  const certificatesList = [
    { id: 'cert_1', name: 'Excel Basics Diploma', requiredLevel: 4, examName: 'Beginner Exam' },
    { id: 'cert_2', name: 'Data Management Diploma', requiredLevel: 8, examName: 'Intermediate Exam' },
    { id: 'cert_3', name: 'Excel Expert Diploma', requiredLevel: 13, examName: 'Advanced Exam' },
    { id: 'cert_4', name: 'Professional MIS Master Certificate', requiredLevel: 16, examName: 'Certification Exam' }
  ];

  const handleDownloadCert = (name: string) => {
    alert(`📥 Downloading PDF Certificate: "${name}"... Complete!`);
  };

  const getIcon = (iconName: string, unlocked: boolean) => {
    const baseClass = `w-6 h-6 transition-transform duration-300`;
    if (!unlocked) return <Lock className={`${baseClass} text-muted-foreground/50`} />;

    switch (iconName) {
      case 'Award':
        return <Award className={`${baseClass} text-emerald-600 dark:text-emerald-400 group-hover:rotate-6`} />;
      case 'Zap':
        return <Zap className={`${baseClass} text-orange-500 fill-orange-500/20 group-hover:scale-110`} />;
      case 'Target':
        return <Zap className={`${baseClass} text-amber-500 group-hover:scale-105`} />; // Map target to zap or generic
      case 'FolderGit':
        return <Award className={`${baseClass} text-blue-500 group-hover:rotate-[-6deg]`} />;
      case 'Trophy':
        return <Trophy className={`${baseClass} text-yellow-500 fill-yellow-500/10 group-hover:scale-110`} />;
      case 'BookOpen':
        return <BookOpen className={`${baseClass} text-emerald-600 dark:text-emerald-400 group-hover:-translate-y-0.5`} />;
      case 'Calculator':
        return <TrendingUp className={`${baseClass} text-violet-500 group-hover:scale-105`} />;
      case 'TrendingUp':
        return <TrendingUp className={`${baseClass} text-indigo-500 group-hover:translate-x-0.5`} />;
      case 'Shield':
        return <Trophy className={`${baseClass} text-blue-600 dark:text-blue-400 group-hover:scale-105`} />;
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
    <div className="space-y-6 font-sans">
      {/* Title */}
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">Progress & Growth Ledger</h2>
        <p className="text-sm text-muted mt-1">Review your learning completions, download certificates, and check earned achievement badges.</p>
      </div>

      {/* Row 1: KPI Statistics cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Module count */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm space-y-1.5">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Modules Completed</span>
          <span className="text-xl font-extrabold text-foreground">{completedModuleIds.length} / 16</span>
        </div>

        {/* Lesson count */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm space-y-1.5">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Lessons Done</span>
          <span className="text-xl font-extrabold text-foreground">{completedLessonIds.length} / {user.totalLessons}</span>
        </div>

        {/* Practice score */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm space-y-1.5">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Practice Score</span>
          <span className="text-xl font-extrabold text-primary">{user.practiceScore}</span>
        </div>

        {/* Level Rank */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm space-y-1.5 col-span-2 md:col-span-1">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Current Rank</span>
          <span className="text-xs font-bold text-foreground truncate block leading-tight mt-1">{user.role}</span>
        </div>

        {/* Streak */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm space-y-1.5">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Streak Logs</span>
          <span className="text-xl font-extrabold text-orange-600 flex items-center gap-1">🔥 {user.streak} Days</span>
        </div>
      </div>

      {/* Overall Progress bar */}
      <div className="bg-card border border-border p-5 rounded-custom shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-foreground">Excel Master Pathway Progress</span>
          <span className="text-primary">{learningPercentage}% Complete</span>
        </div>
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-primary" style={{ width: `${learningPercentage}%` }} />
        </div>
      </div>

      {/* Row 2: Achievements Badges List (All 11 Badges) */}
      <div className="bg-card border border-border p-6 rounded-custom shadow-sm space-y-6">
        <div>
          <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Curriculum Badges ({achievements.filter(a => a.unlocked).length} / 11)
          </h3>
          <p className="text-xs text-muted font-medium mt-1">Unlock badges automatically as you write formulas, complete lessons, or log streaks.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map((badge, idx) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className={`border p-4 rounded-custom flex flex-col items-center text-center gap-3 relative overflow-hidden group transition-all duration-300
                ${badge.unlocked 
                  ? 'bg-card border-border shadow-sm hover:shadow-soft hover:border-primary/20' 
                  : 'bg-slate-50/50 dark:bg-slate-900/20 border-border dark:border-slate-800/80'}`}
            >
              {/* Sparkles overlay */}
              {badge.unlocked && (
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                </div>
              )}

              {/* Badge Circular frame */}
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-105
                ${getBadgeBg(badge.icon, badge.unlocked)}`}
              >
                {getIcon(badge.icon, badge.unlocked)}
              </div>

              {/* Title & Desc */}
              <div className="space-y-1">
                <span className={`text-[11px] font-extrabold block truncate w-full max-w-[100px]
                  ${badge.unlocked ? 'text-foreground font-extrabold' : 'text-muted-foreground'}`}
                >
                  {badge.name}
                </span>
                <span className="text-[8px] text-muted font-medium block leading-normal line-clamp-2">
                  {badge.description}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Row 3: Certificates Download Panel */}
      <div className="bg-card border border-border p-6 rounded-custom shadow-sm space-y-6">
        <div>
          <h3 className="text-base font-extrabold text-foreground flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            PDF Certificates Registry
          </h3>
          <p className="text-xs text-muted font-medium mt-1">Unlock certificate PDFs automatically by reaching milestone levels on the curriculum.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificatesList.map((cert) => {
            const isUnlocked = userLevel >= cert.requiredLevel;
            
            return (
              <div 
                key={cert.id}
                className={`p-4 border rounded-xl flex items-center justify-between gap-4 transition-all
                  ${isUnlocked 
                    ? 'bg-card border-border shadow-sm' 
                    : 'bg-slate-50/50 dark:bg-slate-900/10 border-border opacity-75'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border
                    ${isUnlocked 
                      ? 'bg-emerald-500/10 border-primary/20 text-primary' 
                      : 'bg-slate-100 dark:bg-slate-900 border-border text-muted-foreground/60'}`}>
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-xs font-extrabold ${isUnlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {cert.name}
                    </h4>
                    <p className="text-[10px] text-muted font-medium mt-0.5">
                      {isUnlocked ? `Completed via ${cert.examName}` : `Requires Level ${cert.requiredLevel} to Unlock`}
                    </p>
                  </div>
                </div>

                {isUnlocked ? (
                  <button
                    onClick={() => handleDownloadCert(cert.name)}
                    className="p-2 border border-border hover:border-primary hover:text-primary rounded-xl transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900"
                    title="Download Certificate"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                ) : (
                  <Lock className="w-4 h-4 text-muted-foreground/40 mr-2 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
