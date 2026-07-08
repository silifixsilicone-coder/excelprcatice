'use client';

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { FileText, Clock, Trophy, Award, Lock, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ExamsPageView: React.FC = () => {
  const { user, startPracticeForLesson, addToastNotification } = useDashboard();
  const [activeExamId, setActiveExamId] = useState<string | null>(null);

  const exams = [
    { id: 'e1', name: 'Beginner Exam', desc: 'Tests cell referencing, grids navigation, currency formatting, and basic SUM/AVERAGE math.', duration: '20 mins', questions: 10, reward: 150, requiredLevel: 1, lessonId: 'm3_l1' },
    { id: 'e2', name: 'Intermediate Exam', desc: 'Tests logical IF arguments, text concatenation, LEFT/RIGHT slicing, and VLOOKUP references.', duration: '30 mins', questions: 15, reward: 300, requiredLevel: 4, lessonId: 'm7_l1' },
    { id: 'e3', name: 'Advanced Exam', desc: 'Tests conditional SUMIFS aggregation, XLOOKUP searches, Pivot Table creation, and slicers.', duration: '40 mins', questions: 20, reward: 500, requiredLevel: 8, lessonId: 'm13_l1' },
    { id: 'e4', name: 'Job Ready Practice Exam', desc: 'Tests end-to-end setups of payroll sheets, GST invoice formats, and inventory reorders.', duration: '45 mins', questions: 5, reward: 600, requiredLevel: 12, lessonId: 'm15_l1' },
    { id: 'e5', name: 'Full Excel Certification Exam', desc: 'The final comprehensive test across all 16 levels. Passing unlocks your PDF diploma.', duration: '60 mins', questions: 50, reward: 1000, requiredLevel: 15, lessonId: 'm16_l2' },
  ];

  // Retrieve user level number
  const levelMatch = user.level.match(/Level\s+(\d+)/);
  const userLevel = levelMatch ? parseInt(levelMatch[1]) : 1;

  const handleStartExam = (id: string, name: string, requiredLevel: number, lessonId: string) => {
    if (userLevel < requiredLevel) {
      addToastNotification(`🔒 Locked: Requires Level ${requiredLevel} (You are Level ${userLevel})`);
      return;
    }
    
    addToastNotification(`📝 Initializing Exam: "${name}"... loading parameters.`);
    setActiveExamId(id);
    
    // Simulate loading/launching
    setTimeout(() => {
      startPracticeForLesson(lessonId);
      setActiveExamId(null);
    }, 1500);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Title */}
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">Excel Certification Exams</h2>
        <p className="text-sm text-muted mt-1">Test your spreadsheet speeds, solve cases, and obtain certificates by passing formal tests.</p>
      </div>

      {/* Grid of Exams */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exams.map((exam) => {
          const isLocked = userLevel < exam.requiredLevel;
          const isSimulating = activeExamId === exam.id;
          
          return (
            <motion.div
              key={exam.id}
              className={`bg-card text-card-foreground border border-border p-5 rounded-custom shadow-sm flex flex-col justify-between gap-5 transition-all
                ${isLocked ? 'opacity-65 bg-slate-50/20 dark:bg-slate-900/5' : 'hover:border-primary/20 hover:shadow-soft'}`}
            >
              {/* Header: Title & Lock state */}
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-foreground">{exam.name}</h3>
                    {isLocked && <Lock className="w-3.5 h-3.5 text-muted-foreground/60" />}
                  </div>
                  <span className="text-[10px] text-muted font-bold block">
                    {exam.questions} Practical Questions
                  </span>
                </div>
                
                <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-muted font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Level {exam.requiredLevel}+
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-muted font-medium leading-relaxed">
                {exam.desc}
              </p>

              {/* Metrics (Duration, Reward) */}
              <div className="flex items-center gap-4 text-[10px] font-bold text-muted border-t border-border/40 pt-3">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-muted-foreground" /> {exam.duration}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-500/10" /> +{exam.reward} XP Reward</span>
              </div>

              {/* Action Button */}
              {isLocked ? (
                <div className="w-full bg-slate-100 dark:bg-slate-900/60 text-muted-foreground/60 border border-dashed border-slate-200 dark:border-slate-800 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 select-none">
                  Locked (Requires Level {exam.requiredLevel})
                </div>
              ) : (
                <button
                  onClick={() => handleStartExam(exam.id, exam.name, exam.requiredLevel, exam.lessonId)}
                  disabled={isSimulating}
                  className={`w-full font-bold py-3 px-4 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer
                    ${isSimulating 
                      ? 'bg-slate-100 dark:bg-slate-800 text-muted border border-border cursor-wait' 
                      : 'bg-primary hover:bg-primary-hover text-primary-foreground'}`}
                >
                  {isSimulating ? (
                    'Loading Exam Sheets...'
                  ) : (
                    <>
                      Start Exam Paper
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Certification Diploma Mockup Frame */}
      <div className="border border-border rounded-custom p-6 bg-gradient-to-br from-amber-500/5 to-yellow-500/5 border-dashed border-amber-500/20 text-center space-y-4 max-w-xl mx-auto mt-6">
        <Award className="w-10 h-10 text-amber-500 mx-auto fill-amber-500/10" />
        <div className="space-y-1">
          <h4 className="text-sm font-extrabold text-foreground">Official Diploma Registry</h4>
          <p className="text-xs text-muted leading-relaxed max-w-sm mx-auto">
            Passing the **Full Excel Certification Exam** generates an verified diploma pdf in your progress registry. Complete Level 15 to unlock.
          </p>
        </div>
      </div>
    </div>
  );
};
