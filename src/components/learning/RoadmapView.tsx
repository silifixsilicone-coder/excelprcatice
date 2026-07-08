'use client';

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Module } from '@/data/modules';
import { lessonsData } from '@/data/lessons';
import { 
  Lock, Unlock, CheckCircle, Clock, 
  BarChart, ArrowRight, Play, BookOpen, ChevronRight, HelpCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { CareerRoadmapView } from './CareerRoadmapView';

interface RoadmapViewProps {
  onSelectLesson: (lessonId: string) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ onSelectLesson }) => {
  const { 
    modules, 
    completedLessonIds, 
    completedModuleIds, 
    activeModuleId, 
    setActiveModuleId,
    selectedCareerId
  } = useDashboard();

  const [expandedModuleId, setExpandedModuleId] = useState<string | null>('m1');
  const [activeSubTab, setActiveSubTab] = useState<'standard' | 'career'>('career');

  // Verify lock state of a module
  const isModuleLocked = (module: Module, idx: number) => {
    if (idx === 0) return false; // First module is always unlocked
    
    // Unlocked if previous module is in completedModuleIds
    const prevModule = modules[idx - 1];
    return !completedModuleIds.includes(prevModule.id);
  };

  // Verify progress status
  const getModuleStatus = (module: Module, isLocked: boolean) => {
    if (isLocked) return 'locked';
    if (completedModuleIds.includes(module.id)) return 'completed';
    
    // If some lessons are done, it is in-progress
    const doneLessonsCount = module.lessonIds.filter(id => completedLessonIds.includes(id)).length;
    if (doneLessonsCount > 0) return 'in-progress';
    
    return 'unlocked';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20';
      case 'Intermediate':
        return 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Advanced':
        return 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20';
      default:
        return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-foreground">Excel Master Curriculum</h2>
          <p className="text-xs text-muted font-medium mt-1">Master Excel sequentially. Complete all lessons in a module to unlock the next level.</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold text-muted bg-card border border-border p-2.5 rounded-xl self-start">
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Completed</span>
          <span className="flex items-center gap-1.5"><Unlock className="w-4 h-4 text-amber-500" /> Unlocked</span>
          <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-muted-foreground/60" /> Locked</span>
        </div>
      </div>

      {/* Sub-tab Switcher if Career Path is active */}
      {selectedCareerId && (
        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/60 p-1.5 rounded-xl border border-border self-start">
          <button
            onClick={() => setActiveSubTab('career')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer
              ${activeSubTab === 'career' 
                ? 'bg-card text-foreground shadow-sm border border-border/40' 
                : 'text-muted hover:text-foreground'}`}
          >
            💼 Personalized Career Roadmap
          </button>
          <button
            onClick={() => setActiveSubTab('standard')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer
              ${activeSubTab === 'standard' 
                ? 'bg-card text-foreground shadow-sm border border-border/40' 
                : 'text-muted hover:text-foreground'}`}
          >
            📚 Standard Master Curriculum
          </button>
        </div>
      )}

      {selectedCareerId && activeSubTab === 'career' ? (
        <CareerRoadmapView />
      ) : (
        /* Grid List of modules */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((m, idx) => {
            const isLocked = isModuleLocked(m, idx);
            const status = getModuleStatus(m, isLocked);
            const doneLessons = m.lessonIds.filter(id => completedLessonIds.includes(id)).length;
            const progressPercent = Math.round((doneLessons / m.lessonIds.length) * 100);
            const isExpanded = expandedModuleId === m.id;

            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className={`bg-card border text-card-foreground rounded-custom shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 relative
                  ${isExpanded ? 'border-primary/40 ring-1 ring-primary/20' : 'border-border'}
                  ${isLocked ? 'opacity-70 bg-slate-50/30 dark:bg-slate-900/5' : 'hover:border-primary/20 hover:shadow-soft'}`}
              >
                {/* Level indicator banner */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyColor(m.difficulty)}`}>
                    {m.difficulty}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                    Level {m.level}
                  </span>
                </div>

                {/* Module Main Information */}
                <div className="p-5 flex-1 space-y-4">
                  <div className="flex items-start gap-4">
                    {/* Status Circle */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 mt-0.5
                      ${status === 'completed' ? 'bg-primary/10 border-primary/20 text-primary' : ''}
                      ${status === 'in-progress' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' : ''}
                      ${status === 'unlocked' ? 'bg-slate-100 dark:bg-slate-800 border-border text-foreground' : ''}
                      ${status === 'locked' ? 'bg-slate-100 dark:bg-slate-900 border-dashed border-slate-200 dark:border-slate-800 text-muted-foreground/60' : ''}
                    `}>
                      {status === 'completed' && <CheckCircle className="w-5 h-5 fill-primary/10" />}
                      {status === 'in-progress' && <Unlock className="w-5 h-5 text-amber-500" />}
                      {status === 'unlocked' && <Unlock className="w-5 h-5" />}
                      {status === 'locked' && <Lock className="w-4 h-4" />}
                    </div>

                    {/* Title & Desc */}
                    <div className="space-y-1 pr-16 flex-1 min-w-0">
                      <h3 className="text-sm font-extrabold text-foreground group-hover:text-primary truncate">{m.name}</h3>
                      <p className="text-[11px] text-muted font-medium leading-relaxed line-clamp-2">{m.description}</p>
                    </div>
                  </div>

                  {/* Sub-metrics */}
                  <div className="flex items-center gap-4 text-[10px] font-extrabold text-muted">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-muted-foreground" /> {m.estTime}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-muted-foreground" /> {m.lessonIds.length} Lessons</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><BarChart className="w-3.5 h-3.5 text-muted-foreground" /> {m.practiceCount} Tasks</span>
                  </div>

                  {/* Visual Progress Bar (if unlocked) */}
                  {!isLocked && (
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between text-[9px] font-bold text-muted">
                        <span>Curriculum Completed</span>
                        <span>{progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${progressPercent}%` }} />
                      </div>
                    </div>
                  )}

                  {/* Collapsible Lesson List */}
                  <AnimatePresence>
                    {isExpanded && !isLocked && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-border/80 pt-4 mt-2 space-y-2 overflow-hidden"
                      >
                        <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1">Module Lesson Roadmap</span>
                        {m.lessonIds.map((lId, lIdx) => {
                          const lesson = lessonsData[lId];
                          const isLessonDone = completedLessonIds.includes(lId);
                          if (!lesson) return null;
                          
                          return (
                            <div 
                              key={lId}
                              onClick={() => onSelectLesson(lId)}
                              className={`flex items-center justify-between p-2.5 rounded-xl border border-border bg-slate-50/40 dark:bg-slate-900/10 hover:border-primary/20 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-all cursor-pointer group/item`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="text-[10px] font-extrabold text-muted shrink-0 w-4">
                                  {lIdx + 1}.
                                </span>
                                <span className="text-xs font-bold text-foreground truncate group-hover/item:text-primary transition-colors">
                                  {lesson.title}
                                </span>
                              </div>
                              <div className="shrink-0 pl-2">
                                {isLessonDone ? (
                                  <CheckCircle className="w-4 h-4 fill-primary/10 text-primary" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-muted group-hover/item:translate-x-0.5 transition-transform" />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action buttons at bottom */}
                <div className="px-5 pb-5 pt-2 border-t border-border/40 bg-slate-50/40 dark:bg-slate-900/5">
                  {isLocked ? (
                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground/60 bg-slate-100 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 py-2.5 px-4 rounded-xl justify-center select-none">
                      <Lock className="w-3.5 h-3.5" />
                      Locked: Complete Previous Module
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setExpandedModuleId(isExpanded ? null : m.id)}
                        className="text-xs font-bold text-muted hover:text-foreground py-2.5 px-4 rounded-xl border border-border bg-card hover:bg-accent transition-all active:scale-[0.98]"
                      >
                        {isExpanded ? 'Hide Lessons' : 'View Lessons'}
                      </button>

                      <button
                        onClick={() => onSelectLesson(m.lessonIds[0])}
                        className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-2.5 px-4 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 group/btn"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Start Learning
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
