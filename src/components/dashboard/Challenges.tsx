'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Trophy, CheckCircle, Zap, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export const Challenges: React.FC = () => {
  const { challenges, completeChallenge } = useDashboard();

  // Helper styles for difficulty
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-950/50';
      case 'Intermediate':
        return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-950/50';
      case 'Advanced':
        return 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-950/50';
      default:
        return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500 fill-amber-500/10" />
          Active Challenges
        </span>
        <button className="text-xs text-primary hover:text-primary-hover font-bold transition-colors">
          View all
        </button>
      </div>

      {/* Grid of Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {challenges.map((challenge, idx) => {
          const isDone = challenge.progress === 100;
          return (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card text-card-foreground border border-border p-4.5 rounded-custom shadow-sm hover:shadow-soft hover:border-primary/20 transition-all flex flex-col justify-between gap-4 h-full relative"
            >
              {/* Header: Difficulty & Type */}
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getDifficultyColor(challenge.difficulty)}`}>
                  {challenge.difficulty}
                </span>
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider">
                  {challenge.type}
                </span>
              </div>

              {/* Title & XP */}
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-foreground truncate">{challenge.name}</h4>
                <p className="text-xs text-muted font-medium leading-normal">{challenge.description}</p>
              </div>

              {/* Reward Badge */}
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-xl self-start">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>+{challenge.xpReward} XP</span>
              </div>

              {/* Progress Bar & CTA */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-[10px] font-bold text-muted">
                  <span>Progress</span>
                  <span>{challenge.progress}%</span>
                </div>
                
                {/* Visual Progress bar */}
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${challenge.progress}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full ${isDone ? 'bg-primary' : 'bg-amber-500'}`}
                  />
                </div>

                {/* Complete Trigger Button */}
                {isDone ? (
                  <div className="w-full bg-emerald-500/10 border border-emerald-500/20 text-primary font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5">
                    <CheckCircle className="w-4 h-4" />
                    Claimed
                  </div>
                ) : (
                  <button
                    onClick={() => completeChallenge(challenge.id)}
                    className="w-full bg-slate-50 hover:bg-primary dark:bg-slate-900/60 dark:hover:bg-primary border border-border hover:border-primary text-muted hover:text-primary-foreground font-bold py-2 px-3 rounded-xl text-xs transition-all active:scale-[0.98]"
                  >
                    Solve Challenge
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
