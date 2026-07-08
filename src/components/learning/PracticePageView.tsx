'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { 
  Calculator, Type, BarChart3, Table2, 
  LayoutDashboard, MessageSquareCode, FileText, Play 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const PracticePageView: React.FC = () => {
  const { startPracticeForLesson, setActiveTab } = useDashboard();

  const practiceCategories = [
    { id: 'formula', title: 'Formula Practice', desc: 'Master SUM, AVERAGE, VLOOKUP, IF, and XLOOKUP by writing clean expressions.', icon: Calculator, color: 'from-emerald-500 to-green-600', lessonId: 'm3_l1' },
    { id: 'formatting', title: 'Formatting Practice', desc: 'Configure clean headers, bold alignments, border bounds, and percentage symbols.', icon: Type, color: 'from-blue-500 to-indigo-600', lessonId: 'm2_l1' },
    { id: 'chart', title: 'Chart Practice', desc: 'Generate columns, trend lines, and combined axis charts to plot data aggregates.', icon: BarChart3, color: 'from-amber-500 to-orange-600', lessonId: 'm12_l1' },
    { id: 'pivot', title: 'Pivot Table Practice', desc: 'Aggregate hundreds of rows of corporate records in seconds without writing code.', icon: Table2, color: 'from-pink-500 to-rose-600', lessonId: 'm13_l1' },
    { id: 'dashboard', title: 'Dashboard Practice', desc: 'Tie KPI cards, combined graph lines, and pivot slicers to build reporting controls.', icon: LayoutDashboard, color: 'from-cyan-500 to-blue-600', lessonId: 'm14_l2' },
    { id: 'interview', title: 'Interview Preparation', desc: 'Take standard screening assessments, speed test sheets, and technical case studies.', icon: MessageSquareCode, color: 'from-slate-700 to-slate-900', lessonId: 'm16_l1' },
    { id: 'mock-tests', title: 'Mock Exams Sandbox', desc: 'Complete timed practical spreadsheet exams matching corporate requirements.', icon: FileText, color: 'from-purple-500 to-violet-600', lessonId: 'm16_l2' },
  ];

  const handleStartPractice = (lessonId: string) => {
    startPracticeForLesson(lessonId);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Title */}
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">Interactive Practice Bank</h2>
        <p className="text-sm text-muted mt-1">Select a spreadsheet discipline below to load specialized practice datasets into the editor.</p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {practiceCategories.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              className="bg-card text-card-foreground border border-border p-5 rounded-custom shadow-sm flex flex-col justify-between gap-5 hover:border-primary/20 hover:shadow-soft transition-all"
            >
              {/* Header Icon Frame */}
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-sm shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-foreground">{item.title}</h3>
              </div>

              {/* Description */}
              <p className="text-xs text-muted font-medium leading-relaxed flex-1">
                {item.desc}
              </p>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/40">
                <button
                  onClick={() => setActiveTab('learn')}
                  className="bg-slate-50 hover:bg-accent border border-border text-muted hover:text-foreground font-bold py-2.5 px-3 rounded-xl text-[10px] transition-all active:scale-[0.98] cursor-pointer"
                >
                  Study Guide
                </button>
                <button
                  onClick={() => handleStartPractice(item.lessonId)}
                  className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-2.5 px-3 rounded-xl text-[10px] shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Solve Task
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
