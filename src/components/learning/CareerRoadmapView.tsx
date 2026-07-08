'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { getRoadmapForCareer, WeekItem } from '@/data/roadmaps';
import { lessonsData } from '@/data/lessons';
import { practiceBankData } from '@/data/practiceBank';
import { 
  CheckCircle, Play, Lock, BookOpen, Target, Award, ArrowDown, ChevronRight 
} from 'lucide-react';

export const CareerRoadmapView: React.FC = () => {
  const { 
    selectedCareerId, 
    currentWeek, 
    completedWeeks, 
    completedLessonIds, 
    completedPracticeTaskIds,
    startPracticeTask,
    setActiveLessonId,
    setActiveTab,
    completeActiveWeek
  } = useDashboard();

  const roadmap = getRoadmapForCareer(selectedCareerId || 'data-entry');

  const getWeekStatus = (weekNum: number): 'completed' | 'current' | 'locked' => {
    if (completedWeeks.includes(weekNum) || weekNum < currentWeek) {
      return 'completed';
    }
    if (weekNum === currentWeek) {
      return 'current';
    }
    return 'locked';
  };

  const getStatusStyle = (status: 'completed' | 'current' | 'locked') => {
    switch (status) {
      case 'completed':
        return {
          card: 'border-emerald-500/30 bg-emerald-500/[0.02]',
          badge: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
          dot: 'bg-emerald-500 ring-4 ring-emerald-500/20'
        };
      case 'current':
        return {
          card: 'border-primary ring-2 ring-primary/5 bg-primary/[0.01]',
          badge: 'bg-primary/10 text-primary border-primary/20',
          dot: 'bg-primary ring-4 ring-primary/20 animate-pulse'
        };
      case 'locked':
        return {
          card: 'border-border opacity-70 bg-slate-50/50 dark:bg-slate-900/10',
          badge: 'bg-slate-100 dark:bg-slate-800 text-muted border-border',
          dot: 'bg-slate-300 dark:bg-slate-700'
        };
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-4 font-sans relative">
      
      {/* Dynamic Career Header Summary */}
      <div className="mb-8 p-5 bg-card border border-border rounded-custom shadow-sm flex items-center justify-between gap-4 flex-wrap">
        <div className="space-y-1">
          <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Active Curriculum Roadmap</span>
          <h4 className="text-sm font-extrabold text-foreground">
            {roadmap.careerId.replace('-', ' ').toUpperCase()} Path
          </h4>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted font-bold bg-slate-50 dark:bg-slate-900 px-3.5 py-1.5 rounded-xl border border-border">
          <span>Progress:</span>
          <span className="text-foreground font-extrabold">
            {completedWeeks.length} / 8 Weeks Cleared
          </span>
        </div>
      </div>

      {/* Connected Path Container */}
      <div className="relative space-y-12 pl-8 md:pl-12">
        
        {/* Continuous Connecting Line */}
        <div className="absolute left-[19px] md:left-[27px] top-6 bottom-6 w-[2px] bg-border border-dashed border-slate-300 dark:border-slate-800 pointer-events-none" />

        {/* 8 Weeks Iteration */}
        {roadmap.weeks.map((week) => {
          const status = getWeekStatus(week.weekNum);
          const style = getStatusStyle(status);
          
          return (
            <div key={week.weekNum} className="relative group">
              
              {/* Connecting Dot Pin */}
              <div className={`absolute -left-[21px] md:-left-[29px] top-5 w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${style.dot}`}>
                {status === 'completed' && <CheckCircle className="w-3.5 h-3.5 text-white fill-emerald-500" />}
                {status === 'locked' && <Lock className="w-2.5 h-2.5 text-white" />}
                {status === 'current' && <Play className="w-2.5 h-2.5 text-white fill-current" />}
              </div>

              {/* Week Card */}
              <div className={`border p-5 rounded-custom shadow-soft transition-all duration-300 ${style.card}`}>
                
                {/* Header title */}
                <div className="flex items-start justify-between flex-wrap gap-2 pb-3 border-b border-border/40">
                  <div className="space-y-1">
                    <span className="text-[9px] text-muted font-bold block uppercase tracking-wider">Milestone Week {week.weekNum}</span>
                    <h3 className="text-xs font-extrabold text-foreground leading-snug">{week.title}</h3>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase ${style.badge}`}>
                    {status}
                  </span>
                </div>

                {/* Body details */}
                <div className="mt-3.5 space-y-4">
                  <p className="text-xs text-muted leading-relaxed font-medium">
                    {week.description}
                  </p>

                  {/* Lessons checklist details */}
                  <div className="space-y-2 pt-2 border-t border-border/20">
                    <span className="text-[9px] text-muted font-bold uppercase tracking-wider block">Week Core Curriculum</span>
                    <div className="space-y-1.5">
                      {week.lessonIds.map((lId) => {
                        const lesson = lessonsData[lId];
                        const isDone = completedLessonIds.includes(lId);
                        
                        return (
                          <div 
                            key={lId} 
                            onClick={() => {
                              if (status === 'current' && !isDone) {
                                setActiveLessonId(lId);
                                setActiveTab('learn');
                              }
                            }}
                            className={`flex items-center justify-between p-2.5 rounded-xl border text-[11px] font-bold transition-all
                              ${isDone 
                                ? 'bg-emerald-500/[0.02] border-emerald-500/10 text-primary-hover' 
                                : (status === 'current' 
                                  ? 'bg-slate-50 dark:bg-slate-900 border-border hover:border-primary cursor-pointer' 
                                  : 'border-border/40 text-muted/65')}`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <BookOpen className="w-3.5 h-3.5 shrink-0 text-muted" />
                              <span className="truncate">{lesson?.title || 'Interactive Lesson'}</span>
                            </span>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase
                              ${isDone ? 'bg-emerald-500/10 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-muted'}`}>
                              {isDone ? 'Completed' : 'Study'}
                            </span>
                          </div>
                        );
                      })}

                      {/* Practice Task */}
                      {week.practiceTaskId && (() => {
                        const task = practiceBankData.find(t => t.id === week.practiceTaskId);
                        const isDone = completedPracticeTaskIds.includes(week.practiceTaskId);
                        
                        return (
                          <div 
                            onClick={() => {
                              if (status === 'current' && !isDone) {
                                startPracticeTask(week.practiceTaskId!);
                              }
                            }}
                            className={`flex items-center justify-between p-2.5 rounded-xl border text-[11px] font-bold transition-all
                              ${isDone 
                                ? 'bg-emerald-500/[0.02] border-emerald-500/10 text-primary-hover' 
                                : (status === 'current' 
                                  ? 'bg-slate-50 dark:bg-slate-900 border-border hover:border-primary cursor-pointer' 
                                  : 'border-border/40 text-muted/65')}`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <Target className="w-3.5 h-3.5 shrink-0 text-muted" />
                              <span className="truncate">Practice: {task?.title.split(' - ')[1] || 'Challenge'}</span>
                            </span>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase
                              ${isDone ? 'bg-emerald-500/10 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-muted'}`}>
                              {isDone ? 'Solved' : 'Solve'}
                            </span>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Actions CTA button if current week */}
                  {status === 'current' && (
                    <div className="pt-2">
                      {/* Check if all items in this week are completed */}
                      {week.lessonIds.every(id => completedLessonIds.includes(id)) && 
                       (!week.practiceTaskId || completedPracticeTaskIds.includes(week.practiceTaskId)) ? (
                        <button
                          onClick={() => completeActiveWeek()}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                        >
                          <Award className="w-4 h-4" />
                          Complete Week {week.weekNum} & Unlock Next Week
                        </button>
                      ) : (
                        <div className="text-[10px] text-muted text-center font-medium bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-border/60">
                          Complete all lessons and practice tasks above to clear Week {week.weekNum}.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
};
