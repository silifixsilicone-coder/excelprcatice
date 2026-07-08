'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { BookOpen, Award, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProgressRingCard: React.FC = () => {
  const { user } = useDashboard();

  // Dynamic percentage calculation
  const overallPercentage = Math.round((user.lessonsCompleted / user.totalLessons) * 100) || 65;

  // SVG parameters
  const radius = 55;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallPercentage / 100) * circumference;

  return (
    <div className="bg-card text-card-foreground p-6 rounded-custom border border-border shadow-soft flex flex-col justify-between h-full min-h-[300px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Your Progress
        </span>
        <button className="text-xs text-primary hover:text-primary-hover font-bold transition-colors">
          View all
        </button>
      </div>

      {/* Ring and Info Layout */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4">
        {/* Animated Progress Ring */}
        <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
          <svg width="140" height="140" viewBox="0 0 140 140" className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-slate-100 dark:text-slate-800"
            />
            {/* Progress circle */}
            <motion.circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke="var(--primary)"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          {/* Centered Percentage */}
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-foreground">{overallPercentage}%</span>
            <span className="text-[10px] font-semibold text-muted tracking-wider uppercase">Completed</span>
          </div>
        </div>

        {/* Detailed Stats Column */}
        <div className="flex-1 w-full space-y-4 font-sans">
          {/* Stat 1: Lessons */}
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border text-muted mt-0.5">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted font-medium">Lessons Completed</p>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-base font-bold text-foreground">{user.lessonsCompleted}</span>
                <span className="text-xs text-muted font-medium">/ {user.totalLessons}</span>
              </div>
            </div>
          </div>

          {/* Stat 2: Practice Score */}
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border text-primary-hover mt-0.5">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted font-medium">Practice Score</p>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-base font-bold text-foreground text-primary-hover">{user.practiceScore}</span>
                <span className="text-xs text-muted font-medium">/ {user.maxPracticeScore}</span>
              </div>
            </div>
          </div>

          {/* Stat 3: Streak */}
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-950/50 text-orange-600 mt-0.5">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div>
              <p className="text-xs text-muted font-medium">Current Streak</p>
              <span className="text-base font-bold text-orange-600 flex items-center gap-1 mt-0.5">
                🔥 {user.streak} Days
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
