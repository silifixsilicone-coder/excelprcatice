'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Trophy, Target, Zap, Play, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const GoalStatusCard: React.FC = () => {
  const { 
    user,
    dailyGoalProgress,
    weeklyGoalProgress,
    dailyGoalCompleted,
    weeklyGoalCompleted,
    recommendedNextLesson,
    startPracticeForLesson,
    completedLessonIds
  } = useDashboard();

  return (
    <div className="bg-card text-card-foreground p-6 rounded-custom border border-border shadow-soft flex flex-col justify-between h-full min-h-[300px] gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3 shrink-0">
        <span className="font-bold text-base text-foreground flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Learning Mission
        </span>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-muted font-bold px-2 py-0.5 rounded-full">
          Streak: 🔥 {user.streak} days
        </span>
      </div>

      {/* Goal Items */}
      <div className="space-y-4 flex-1 font-sans">
        {/* Active Mission */}
        <div className="p-3.5 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl space-y-1">
          <span className="text-[9px] font-bold text-muted uppercase tracking-wider block">Current Rank Objective</span>
          <p className="text-xs font-bold text-foreground leading-snug">
            {recommendedNextLesson 
              ? `Advance to ${user.role} by completing "${recommendedNextLesson.title}".`
              : "Incredible! You have completed all lessons in the Excel curriculum."}
          </p>
        </div>

        {/* Daily Goal */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500/10" />
              Daily Goal (1 Lesson)
            </span>
            <span className="text-[10px] font-extrabold text-muted">
              {dailyGoalCompleted ? 'Goal Reached!' : '0 / 1'}
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500" style={{ width: `${dailyGoalProgress * 100}%` }} />
          </div>
        </div>

        {/* Weekly Goal */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-500/10" />
              Weekly Goal (5 Lessons)
            </span>
            <span className="text-[10px] font-extrabold text-muted">
              {weeklyGoalProgress} / 5
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500" style={{ width: `${(weeklyGoalProgress / 5) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Recommended Next Lesson Card */}
      {recommendedNextLesson && (
        <div className="border border-border/80 p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/10 space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-muted uppercase tracking-wider">Recommended Next</span>
            <span className="text-[8px] bg-primary/10 border border-primary/20 text-primary font-bold px-2 py-0.5 rounded-full uppercase">
              {recommendedNextLesson.id.replace('_', ' ').toUpperCase()}
            </span>
          </div>
          
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-foreground truncate">{recommendedNextLesson.title}</h4>
            <p className="text-[10px] text-muted font-medium line-clamp-1 leading-snug">
              {recommendedNextLesson.description}
            </p>
          </div>

          <button
            onClick={() => startPracticeForLesson(recommendedNextLesson.id)}
            className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-2 px-3 rounded-xl text-[10px] shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1"
          >
            <Play className="w-3 h-3 fill-current" />
            Resume Pathway
          </button>
        </div>
      )}
    </div>
  );
};
