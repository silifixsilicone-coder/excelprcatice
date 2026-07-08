'use client';

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { practiceBankData, categoriesList, PracticeTask } from '@/data/practiceBank';
import { 
  Trophy, Target, Flame, Clock, Award, Play, CheckCircle, 
  HelpCircle, ChevronRight, BookOpen, Info, Sparkles 
} from 'lucide-react';
import { motion } from 'framer-motion';

const levelsList: ('Beginner' | 'Intermediate' | 'Advanced')[] = ['Beginner', 'Intermediate', 'Advanced'];

export const PracticePageView: React.FC = () => {
  const { 
    user,
    completedPracticeTaskIds, 
    practiceAttemptsCount, 
    correctPracticeCount, 
    bestPracticeStreak, 
    practiceTimeTaken, 
    practiceAccuracy, 
    startPracticeTask 
  } = useDashboard();

  // Navigation and filtering states
  const [activeCategoryId, setActiveCategoryId] = useState<number>(1);
  const [activeLevel, setActiveLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [selectedTask, setSelectedTask] = useState<PracticeTask | null>(null);

  // Group tasks by category and difficulty
  const activeCategoryTasks = practiceBankData.filter(t => t.categoryId === activeCategoryId);
  const filteredTasks = activeCategoryTasks.filter(t => t.level === activeLevel);

  // Compute category completion stats
  const getCategoryCompletionCount = (catId: number): number => {
    const catTasks = practiceBankData.filter(t => t.categoryId === catId);
    return catTasks.filter(t => completedPracticeTaskIds.includes(t.id)).length;
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'Intermediate': return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
      case 'Advanced': return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* 1. STATS METRICS PANEL */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Completed count */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-primary flex items-center justify-center shrink-0 border border-primary/10">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Completed Tasks</span>
            <span className="text-base font-extrabold text-foreground mt-0.5 block">
              {completedPracticeTaskIds.length} / 192
            </span>
          </div>
        </div>

        {/* Accuracy */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0 border border-blue-500/10">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Accuracy Rate</span>
            <span className="text-base font-extrabold text-foreground mt-0.5 block">
              {practiceAccuracy}%
            </span>
          </div>
        </div>

        {/* XP */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/10">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Practice XP</span>
            <span className="text-base font-extrabold text-foreground mt-0.5 block">
              {user.xp} XP
            </span>
          </div>
        </div>

        {/* Streak */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0 border border-orange-500/10">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Best Streak</span>
            <span className="text-base font-extrabold text-orange-600 mt-0.5 block">
              🔥 {bestPracticeStreak} Tasks
            </span>
          </div>
        </div>

        {/* Time Taken */}
        <div className="bg-card border border-border p-4.5 rounded-custom shadow-sm flex items-center gap-3 col-span-2 md:col-span-1">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0 border border-purple-500/10">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Time Invested</span>
            <span className="text-base font-extrabold text-foreground mt-0.5 block">
              ⏱️ {practiceTimeTaken} Mins
            </span>
          </div>
        </div>
      </div>

      {/* 2. SPLIT WORKSPACE: Categories Sidebar (left) vs Tasks Browser (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Categories selection sidebar (col-span-3) */}
        <div className="lg:col-span-4 bg-card border border-border rounded-custom shadow-sm overflow-hidden divide-y divide-border">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between border-b border-border">
            <span className="font-extrabold text-xs text-foreground tracking-wide uppercase">Curriculum Categories</span>
            <span className="text-[9px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">
              12 Tasks Each
            </span>
          </div>

          <div className="max-h-[580px] overflow-y-auto divide-y divide-border/60">
            {categoriesList.map((name, index) => {
              const catId = index + 1;
              const isActive = activeCategoryId === catId;
              const solvedCount = getCategoryCompletionCount(catId);
              
              return (
                <button
                  key={catId}
                  onClick={() => {
                    setActiveCategoryId(catId);
                    setSelectedTask(null);
                  }}
                  className={`w-full p-3.5 text-left text-xs transition-all flex items-center justify-between gap-3 group cursor-pointer
                    ${isActive 
                      ? 'bg-primary/5 text-primary font-extrabold border-l-4 border-primary' 
                      : 'hover:bg-slate-50/50 dark:hover:bg-slate-900/20 text-muted hover:text-foreground'}`}
                >
                  <div className="min-w-0">
                    <span className="block font-bold truncate">{catId}. {name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full
                      ${solvedCount === 12 
                        ? 'bg-emerald-500/10 text-primary' 
                        : 'bg-slate-100 dark:bg-slate-800 text-muted-foreground'}`}>
                      {solvedCount} / 12
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Tasks panel & detail specs (col-span-9) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Level Switcher tabs */}
          <div className="flex items-center justify-between border-b border-border pb-3 flex-wrap gap-3">
            <h3 className="font-extrabold text-base text-foreground tracking-tight">
              {categoriesList[activeCategoryId - 1]}
            </h3>
            
            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/60 p-1 rounded-xl border border-border">
              {levelsList.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => {
                    setActiveLevel(lvl);
                    setSelectedTask(null);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer
                    ${activeLevel === lvl 
                      ? 'bg-card text-foreground shadow-sm' 
                      : 'text-muted hover:text-foreground'}`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Active Level Tasks list (Practice, Job, Timed, Mock) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTasks.map((task) => {
              const isSolved = completedPracticeTaskIds.includes(task.id);
              const isSelected = selectedTask?.id === task.id;
              
              return (
                <div
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={`p-4 border rounded-custom bg-card cursor-pointer transition-all flex flex-col justify-between gap-4 shadow-sm hover:shadow-soft hover:border-primary/20
                    ${isSelected ? 'border-primary ring-2 ring-primary/10' : ''}`}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-muted font-bold px-2 py-0.5 rounded-full uppercase">
                        {task.type}
                      </span>
                      <h4 className="text-xs font-extrabold text-foreground leading-snug mt-1">
                        {task.title.split(' - ')[1]}
                      </h4>
                    </div>

                    {isSolved && (
                      <span className="p-1 rounded-full bg-emerald-500/10 text-primary border border-primary/20">
                        <CheckCircle className="w-3.5 h-3.5 fill-current" />
                      </span>
                    )}
                  </div>

                  {/* Estimated metrics */}
                  <div className="flex items-center justify-between text-[10px] text-muted font-bold pt-2 border-t border-border/40">
                    <span className="flex items-center gap-1">⏱️ {task.estimatedTime}</span>
                    <span className="text-amber-500 font-extrabold">+{task.xpReward} XP</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Task Details spec */}
          {selectedTask && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border p-5 rounded-custom shadow-soft space-y-6 font-sans"
            >
              {/* Header Title */}
              <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-border">
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-foreground">{selectedTask.title}</h4>
                  <span className="text-[10px] text-muted font-medium block uppercase tracking-wider">
                    {selectedTask.type} • {selectedTask.estimatedTime} limit
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyColor(selectedTask.level)}`}>
                    {selectedTask.level}
                  </span>
                  <span className="text-[10px] bg-amber-500/10 text-amber-500 font-extrabold px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    +{selectedTask.xpReward} XP
                  </span>
                </div>
              </div>

              {/* Instructions */}
              <div className="space-y-2">
                <span className="text-[10px] text-muted font-bold uppercase tracking-wider block">Instructions Description</span>
                <p className="text-xs text-foreground font-medium leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-border">
                  {selectedTask.description}
                </p>
              </div>

              {/* Sample Table */}
              <div className="space-y-2">
                <span className="text-[10px] text-muted font-bold uppercase tracking-wider block">Sample Table Preview</span>
                <div className="overflow-x-auto border border-border rounded-xl bg-card">
                  <table className="w-full text-[10px] text-left text-foreground border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-900/60 text-muted-foreground border-b border-border">
                        <th className="p-2 border-r border-border font-bold">Cell</th>
                        <th className="p-2 font-bold">Value / Label</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {Object.keys(selectedTask.sampleTable).map((cellRef) => {
                        const cell = selectedTask.sampleTable[cellRef];
                        return (
                          <tr key={cellRef} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10">
                            <td className="p-2 border-r border-border font-mono font-bold text-muted">{cellRef}</td>
                            <td className={`p-2 ${cell.style?.bold ? 'font-extrabold' : ''}`} style={{ backgroundColor: cell.style?.backgroundColor }}>
                              {cell.value}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Expected Output & Solution Code */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl space-y-1.5">
                  <span className="text-[9px] text-muted font-bold uppercase tracking-wider block">Target Cell Output</span>
                  <div className="font-mono text-xs text-primary font-bold">
                    Expected output in cell <span className="underline">{selectedTask.targetCell}</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl space-y-1.5 relative overflow-hidden group">
                  <span className="text-[9px] text-muted font-bold uppercase tracking-wider block">Solution Formula Code</span>
                  <div className="font-mono text-xs text-foreground font-bold blur-sm hover:blur-none transition-all duration-300 select-all cursor-pointer" title="Hover to reveal formula">
                    {selectedTask.expectedOutput}
                  </div>
                  <div className="absolute right-3 top-3 text-[8px] bg-slate-200 dark:bg-slate-800 text-muted px-1.5 py-0.5 rounded font-bold uppercase pointer-events-none">
                    Hover to reveal
                  </div>
                </div>
              </div>

              {/* Hint */}
              <div className="p-3.5 bg-yellow-500/5 border border-yellow-500/10 rounded-xl flex items-start gap-2 text-xs text-amber-700 dark:text-amber-400 font-sans">
                <span className="font-bold shrink-0">💡 Hint:</span>
                <p className="font-medium leading-relaxed">{selectedTask.hint}</p>
              </div>

              {/* CTA Start Practice Task */}
              <button
                onClick={() => startPracticeTask(selectedTask.id)}
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-3.5 px-4 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                Load Task in Spreadsheet Grid
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
