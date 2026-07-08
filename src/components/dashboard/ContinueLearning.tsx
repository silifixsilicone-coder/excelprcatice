'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { modules as modulesList } from '@/data/modules';
import { lessonsData } from '@/data/lessons';
import { Code, Table, BarChart2, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContinueLearning: React.FC = () => {
  const { 
    completedLessonIds, 
    setActiveLessonId, 
    setActiveTab 
  } = useDashboard();

  // Helper for icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5 text-emerald-600" />;
      case 'Table':
        return <Table className="w-5 h-5 text-indigo-600" />;
      case 'BarChart':
        return <BarChart2 className="w-5 h-5 text-blue-600" />;
      default:
        return <Code className="w-5 h-5 text-emerald-600" />;
    }
  };

  // Helpers for difficulty badges
  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-950/50';
      case 'Intermediate':
        return 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-950/50';
      case 'Advanced':
        return 'bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-950/50';
      default:
        return 'bg-slate-50 dark:bg-slate-900 text-slate-700 border-slate-200';
    }
  };

  // Find 3 lessons to display
  const getContinueLessons = () => {
    const list: any[] = [];
    
    // Find uncompleted ones first
    for (const m of modulesList) {
      for (const lessonId of m.lessonIds) {
        if (!completedLessonIds.includes(lessonId)) {
          const lesson = lessonsData[lessonId];
          if (lesson) {
            list.push({
              id: lessonId,
              name: lesson.title,
              difficulty: m.difficulty,
              progress: 0,
              icon: m.level <= 3 ? 'Code' : (m.level <= 7 ? 'Table' : 'BarChart')
            });
          }
        }
        if (list.length >= 3) break;
      }
      if (list.length >= 3) break;
    }

    // Fallback: fill with completed ones if needed
    if (list.length < 3) {
      for (const lessonId of completedLessonIds) {
        if (list.length >= 3) break;
        const lesson = lessonsData[lessonId];
        if (lesson && !list.find(x => x.id === lessonId)) {
          const m = modulesList.find(mod => mod.id === lesson.moduleId) || modulesList[0];
          list.push({
            id: lessonId,
            name: lesson.title,
            difficulty: m.difficulty,
            progress: 100,
            icon: m.level <= 3 ? 'Code' : (m.level <= 7 ? 'Table' : 'BarChart')
          });
        }
      }
    }

    return list;
  };

  const lessonsToShow = getContinueLessons();

  const handleLessonStart = (id: string) => {
    setActiveLessonId(id);
    setActiveTab('learn');
  };

  return (
    <div className="space-y-4 h-full">
      {/* Title Header */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground">Continue Learning</span>
        <button 
          onClick={() => { setActiveLessonId(null); setActiveTab('learn'); }}
          className="text-xs text-primary hover:text-primary-hover font-bold transition-colors"
        >
          View all
        </button>
      </div>

      {/* 3 cards list */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4">
        {lessonsToShow.length === 0 ? (
          <div className="p-4 bg-card border border-border rounded-custom text-center text-xs text-muted">
            No lessons available. Start learning in Settings or Dashboard!
          </div>
        ) : (
          lessonsToShow.map((lesson, idx) => {
            const isCompleted = lesson.progress === 100;
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card text-card-foreground border border-border p-4 rounded-custom shadow-sm hover:shadow-soft hover:border-primary/20 transition-all flex items-center justify-between gap-4 group"
              >
                {/* Left Side: Icon & Info */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {/* Custom Icon Container */}
                  <div className={`w-12 h-12 rounded-xl border border-border flex items-center justify-center shrink-0
                    ${lesson.icon === 'Code' ? 'bg-emerald-50/50 dark:bg-emerald-950/10' : ''}
                    ${lesson.icon === 'Table' ? 'bg-indigo-50/50 dark:bg-indigo-950/10' : ''}
                    ${lesson.icon === 'BarChart' ? 'bg-blue-50/50 dark:bg-blue-950/10' : ''}
                  `}>
                    {getIcon(lesson.icon)}
                  </div>

                  {/* Info & Progress */}
                  <div className="flex-1 min-w-0 space-y-1.5 font-sans">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
                        {lesson.name}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyStyles(lesson.difficulty)} shrink-0`}>
                        {lesson.difficulty}
                      </span>
                    </div>

                    {/* Custom Progress Bar */}
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${lesson.progress}%` }}
                          transition={{ duration: 1 }}
                          className="h-full bg-primary"
                        />
                      </div>
                      <span className="text-[10px] font-bold text-muted min-w-[28px] text-right">
                        {lesson.progress}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Action Button */}
                {isCompleted ? (
                  <div className="p-2.5 text-primary shrink-0" title="Completed">
                    <CheckCircle2 className="w-5 h-5 fill-current text-primary" />
                  </div>
                ) : (
                  <button
                    onClick={() => handleLessonStart(lesson.id)}
                    className="p-2.5 rounded-xl border border-border bg-slate-50 dark:bg-slate-900/60 hover:bg-primary hover:text-primary-foreground hover:border-primary text-muted transition-all shrink-0 active:scale-95 flex items-center justify-center cursor-pointer"
                    title="Continue Lesson"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};
