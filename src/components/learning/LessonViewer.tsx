'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { lessonsData, LessonDetails } from '@/data/lessons';
import { modules as modulesList } from '@/data/modules';
import { 
  Play, BookOpen, CheckCircle, ChevronLeft, 
  ArrowRight, FileSpreadsheet, AlertTriangle, Lightbulb, Code 
} from 'lucide-react';
import { motion } from 'framer-motion';

interface LessonViewerProps {
  lessonId: string;
  onBack: () => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({ lessonId, onBack }) => {
  const { 
    completedLessonIds, 
    startPracticeForLesson, 
    completeLessonManually,
    setActiveLessonId
  } = useDashboard();

  const lesson = lessonsData[lessonId];
  if (!lesson) {
    return (
      <div className="bg-card text-card-foreground border border-border p-6 rounded-custom text-center">
        <p className="text-sm text-muted">Lesson not found.</p>
        <button onClick={onBack} className="text-xs text-primary font-bold mt-4">Go Back</button>
      </div>
    );
  }

  const isCompleted = completedLessonIds.includes(lessonId);

  // Find next lesson in sequence
  const getNextLessonId = (): string | null => {
    const modules = modulesList;
    const currentModuleIdx = modules.findIndex(m => m.id === lesson.moduleId);
    if (currentModuleIdx === -1) return null;

    const moduleObj = modules[currentModuleIdx];
    const currentLessonIdx = moduleObj.lessonIds.indexOf(lessonId);

    // If there is another lesson in the active module
    if (currentLessonIdx !== -1 && currentLessonIdx + 1 < moduleObj.lessonIds.length) {
      return moduleObj.lessonIds[currentLessonIdx + 1];
    }

    // Else find the first lesson of the next module in sequence
    if (currentModuleIdx + 1 < modules.length) {
      const nextModuleObj = modules[currentModuleIdx + 1];
      
      // But verify if the next module is unlocked.
      // Wait, let's let them view it if they click "Next Lesson", or handle unlock warning.
      return nextModuleObj.lessonIds[0];
    }

    return null;
  };

  const nextLessonId = getNextLessonId();

  const handleNextClick = () => {
    if (nextLessonId) {
      setActiveLessonId(nextLessonId);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onBack();
    }
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto pb-10">
      {/* 1. BACK BUTTON & TITLE BARS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-border hover:border-primary text-muted hover:text-foreground bg-card rounded-xl transition-all active:scale-95"
            title="Back to Roadmap"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
              Curriculum Module {lesson.moduleId.replace('m', '')}
            </span>
            <h2 className="text-xl font-extrabold text-foreground mt-0.5">{lesson.title}</h2>
          </div>
        </div>

        {isCompleted && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-primary text-xs font-bold self-start">
            <CheckCircle className="w-4 h-4" />
            <span>Completed Lesson</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* LEFT COLUMN: LESSON DETAILS */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overview text */}
          <div className="bg-card border border-border rounded-custom p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-foreground">Overview</h3>
            <p className="text-xs text-muted font-medium leading-relaxed">{lesson.description}</p>
          </div>

          {/* Learning Objectives */}
          <div className="bg-card border border-border rounded-custom p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              Learning Objectives
            </h3>
            <ul className="space-y-2 text-xs text-muted font-medium pl-1">
              {lesson.learningObjectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Examples */}
          <div className="bg-card border border-border rounded-custom p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Code className="w-4 h-4 text-indigo-600" />
              Syntax & Examples
            </h3>
            <div className="space-y-3">
              {lesson.examples.map((ex, i) => (
                <div key={i} className="p-3 bg-slate-50 dark:bg-slate-900 border border-border rounded-xl font-mono text-[11px] text-slate-700 dark:text-slate-300 leading-normal flex items-start gap-2.5">
                  <span className="text-primary font-bold shrink-0">EX:</span>
                  <span className="break-all">{ex}</span>
                </div>
              ))}
            </div>
            
            {/* Custom Interactive Table Blueprint representing spreadsheet formula concepts */}
            <div className="border border-border/80 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
              <div className="p-2 border-b border-border bg-slate-100/50 dark:bg-slate-900/40 text-[9px] font-bold text-muted uppercase tracking-wider text-center">
                Visual Concept Blueprint
              </div>
              <div className="p-4 flex flex-col items-center justify-center gap-2 min-h-[100px] text-center">
                {lesson.relatedFormula.startsWith('=') ? (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-muted block">Related Formula Function:</span>
                    <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 text-primary font-mono text-sm font-extrabold rounded-2xl select-all shadow-sm">
                      {lesson.relatedFormula}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-muted block">Feature:</span>
                    <span className="inline-block px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 font-mono text-sm font-extrabold rounded-2xl shadow-sm">
                      {lesson.relatedFormula}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TIPS & PITFALLS & CTAs */}
        <div className="space-y-6">
          {/* Tips */}
          <div className="bg-gradient-to-br from-amber-500/5 to-yellow-500/5 border border-amber-500/10 rounded-custom p-5 space-y-3 relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-amber-500/5 blur-xl pointer-events-none" />
            <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400 flex items-center gap-2">
              <Lightbulb className="w-4.5 h-4.5 text-amber-500 fill-amber-500/10" />
              Pro Tips
            </h3>
            <ul className="space-y-2.5 text-xs text-amber-900/80 dark:text-amber-400/80 font-medium pl-1">
              {lesson.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-500 shrink-0 mt-0.5">•</span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Mistakes */}
          <div className="bg-gradient-to-br from-red-500/5 to-rose-500/5 border border-red-500/10 rounded-custom p-5 space-y-3 relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-red-500/5 blur-xl pointer-events-none" />
            <h3 className="text-sm font-bold text-red-700 dark:text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-4.5 h-4.5 text-red-500 fill-red-500/10" />
              Common Pitfalls
            </h3>
            <ul className="space-y-2.5 text-xs text-red-900/80 dark:text-red-400/80 font-medium pl-1">
              {lesson.commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-red-500 shrink-0 mt-0.5">•</span>
                  <span className="leading-relaxed">{mistake}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Action Cards */}
          <div className="bg-card border border-border p-5 rounded-custom space-y-4 shadow-md">
            <h3 className="text-xs font-extrabold text-muted uppercase tracking-wider">Lesson Practice Task</h3>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 border border-border rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-muted uppercase">Prompt:</span>
              <p className="text-xs font-bold text-foreground leading-normal">{lesson.practiceInstructions}</p>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => startPracticeForLesson(lessonId)}
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-3 px-4 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
              >
                <FileSpreadsheet className="w-4 h-4" />
                Practice in Spreadsheet
              </button>

              <button
                onClick={() => completeLessonManually(lessonId)}
                className="w-full bg-slate-50 hover:bg-accent border border-border text-muted hover:text-foreground font-bold py-2.5 px-4 rounded-xl text-xs transition-all active:scale-[0.98]"
              >
                Mark as Completed
              </button>
            </div>
          </div>

          {/* Next Lesson Action Card */}
          <button
            onClick={handleNextClick}
            className="w-full bg-card hover:bg-slate-50 dark:hover:bg-slate-900 border border-border hover:border-primary text-foreground font-bold py-3 px-4 rounded-custom text-xs shadow-sm hover:shadow-soft transition-all active:scale-[0.98] flex items-center justify-between gap-2 group"
          >
            <span className="text-left text-xs font-bold">
              {nextLessonId ? 'Proceed to Next Lesson' : 'Back to Roadmap'}
            </span>
            <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
