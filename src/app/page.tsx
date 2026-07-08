'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProgressRingCard } from '@/components/dashboard/ProgressRingCard';
import { ContinueLearning } from '@/components/dashboard/ContinueLearning';
import { PracticeArea } from '@/components/dashboard/PracticeArea';
import { Projects } from '@/components/dashboard/Projects';
import { RoadmapView } from '@/components/learning/RoadmapView';
import { LessonViewer } from '@/components/learning/LessonViewer';
import { FormulasPageView } from '@/components/learning/FormulasPageView';
import { careersData } from '@/data/careers';
import { getRoadmapForCareer } from '@/data/roadmaps';
import { dailyMissionsData } from '@/data/missions';
import { practiceBankData } from '@/data/practiceBank';
import { PracticePageView } from '@/components/learning/PracticePageView';
import { ExamsPageView } from '@/components/learning/ExamsPageView';
import { ProgressPageView } from '@/components/learning/ProgressPageView';
import { CareerSelectionView } from '@/components/learning/CareerSelectionView';
import { lessonsData } from '@/data/lessons';
import { 
  Home, BookOpen, Calculator, Target, FolderOpen, 
  FileText, TrendingUp, Award, Crown, Settings, Zap, Check 
} from 'lucide-react';

export default function HomeLayout() {
  const { 
    sidebarOpen, 
    activeTab, 
    setActiveTab, 
    spreadsheet,
    activeLessonId,
    setActiveLessonId,
    challenges,
    completeChallenge,
    completedLessonIds,
    user,
    learningPercentage,
    estimatedRemainingTime,
    recommendedNextLesson,
    modules,
    achievements,
    selectedCareerId,
    currentWeek,
    completedWeeks,
    dailyMissionProgress,
    dailyMissionCompleted,
    dailyMissionId,
    completeActiveWeek,
    completedPracticeTaskIds,
    startPracticeTask,
    setSelectedCareerId,
    setSidebarOpen
  } = useDashboard();

  if (selectedCareerId === null) {
    return <CareerSelectionView />;
  }

  // Find current career details
  const currentCareer = careersData.find(c => c.id === selectedCareerId) || careersData[0];
  const careerRoadmap = getRoadmapForCareer(selectedCareerId || 'data-entry');
  const activeWeekItem = careerRoadmap.weeks.find(w => w.weekNum === currentWeek) || careerRoadmap.weeks[0];

  // Calculate study stats
  const careerLessonsList = careerRoadmap.weeks.flatMap(w => w.lessonIds);
  const totalCareerLessons = careerLessonsList.length;
  const completedCareerLessonsCount = careerLessonsList.filter(id => completedLessonIds.includes(id)).length;
  const remainingCareerLessons = totalCareerLessons - completedCareerLessonsCount;

  // Active week stats
  const activeWeekLessonsCount = activeWeekItem.lessonIds.length;
  const completedActiveWeekLessons = activeWeekItem.lessonIds.filter(id => completedLessonIds.includes(id));
  const isWeekLessonsCompleted = completedActiveWeekLessons.length === activeWeekLessonsCount;
  const weekProgressPercentage = Math.round((completedActiveWeekLessons.length / activeWeekLessonsCount) * 100) || 0;

  // Next roadmap target item details
  const nextRoadmapLessonId = activeWeekItem.lessonIds.find(id => !completedLessonIds.includes(id));
  const nextRoadmapLessonObj = nextRoadmapLessonId ? lessonsData[nextRoadmapLessonId] : null;

  // Check if practice is complete
  const isPracticeCompleted = activeWeekItem.practiceTaskId 
    ? completedPracticeTaskIds.includes(activeWeekItem.practiceTaskId)
    : true;

  // Remaining weeks count
  const remainingWeeksCount = Math.max(8 - completedWeeks.length, 1);
  const estimatedCompletionText = `${remainingWeeksCount} Week${remainingWeeksCount > 1 ? 's' : ''}`;

  // Current mission details
  const activeMissionObj = dailyMissionsData.find(m => m.id === dailyMissionId) || dailyMissionsData[0];

  // Mobile Bottom Navigation items (simplified mapping)
  const mobileNavItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'practice', label: 'Practice', icon: Target },
    { id: 'templates', label: 'Templates', icon: FolderOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-all duration-300 font-sans pb-16 lg:pb-0">
      {/* 1. DESKTOP SIDEBAR */}
      <Sidebar />

      {/* Mobile Sidebar Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 lg:hidden transition-all duration-300 cursor-pointer"
        />
      )}

      {/* 2. MAIN SCROLLABLE CONTENT CONTAINER */}
      <div 
        className={`transition-all duration-300 min-h-screen flex flex-col
          ${sidebarOpen ? 'lg:pl-[280px]' : 'lg:pl-[80px]'}`}
      >
        {/* Top Header */}
        <Header />

        {/* Page Inner Container */}
        <main className="flex-1 p-4 md:p-6 space-y-6 max-w-[1600px] w-full mx-auto">
          {/* RENDER PAGES BASED ON DYNAMIC TAB CLICK */}
          {activeTab === 'dashboard' ? (
            /* MAIN DASHBOARD (PRACTICE-FIRST IA GRID LAYOUT) */
            <div className="space-y-6">
              
              {/* Welcome Header */}
              <div className="flex items-center justify-between font-sans mb-1 flex-wrap gap-2">
                <div className="space-y-1">
                  <h2 className="text-xl font-extrabold text-foreground tracking-tight">
                    Welcome back, {user.role}!
                  </h2>
                  <p className="text-xs text-muted font-semibold tracking-wide text-primary">
                    📌 Continue your roadmap
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCareerId(null)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-muted hover:text-foreground border border-border rounded-xl text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  Change Career Goal 🔄
                </button>
              </div>

              {/* Career Roadmaps-based Continue Learning Strip */}
              <div className="h-[90px] bg-card text-card-foreground border border-border rounded-custom px-5 flex items-center justify-between gap-4 shadow-sm font-sans shrink-0 overflow-hidden">
                {/* Details */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">
                      Week {currentWeek}: {activeWeekItem.title}
                    </span>
                    <span className="text-sm font-extrabold text-foreground truncate block mt-0.5">
                      {!isWeekLessonsCompleted 
                        ? (nextRoadmapLessonObj?.title || 'Next Lesson')
                        : (!isPracticeCompleted 
                          ? 'Weekly Practical Challenge' 
                          : 'Weekly Milestones Cleared!')}
                    </span>
                  </div>
                </div>

                {/* Progress Bar & Time */}
                <div className="hidden md:flex flex-col gap-1.5 w-48 shrink-0">
                  <div className="flex items-center justify-between text-[10px] font-bold text-muted">
                    <span>Week Progress</span>
                    <span>{weekProgressPercentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-500" style={{ width: `${weekProgressPercentage}%` }} />
                  </div>
                </div>

                {/* Time & Resume Button */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] text-muted font-bold uppercase tracking-wider block">Estimated Completion</span>
                    <span className="text-xs font-bold text-foreground mt-0.5 block">{estimatedCompletionText} remaining</span>
                  </div>

                  {!isWeekLessonsCompleted ? (
                    <button
                      onClick={() => {
                        if (nextRoadmapLessonId) {
                          setActiveLessonId(nextRoadmapLessonId);
                          setActiveTab('learn');
                        }
                      }}
                      className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-4 py-2.5 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 shrink-0"
                    >
                      Resume Learning ➡️
                    </button>
                  ) : (!isPracticeCompleted ? (
                    <button
                      onClick={() => {
                        if (activeWeekItem.practiceTaskId) {
                          startPracticeTask(activeWeekItem.practiceTaskId);
                        }
                      }}
                      className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-4 py-2.5 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 shrink-0 animate-bounce"
                    >
                      Solve Week Practice 🏋️
                    </button>
                  ) : (
                    <button
                      onClick={() => completeActiveWeek()}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 shrink-0 animate-pulse"
                    >
                      Complete Week {currentWeek} 🎉
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid split: 70% Left Workspace, 30% Right Sidebar */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">
                
                {/* 70% Column (Workspace & Grid) */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Practice Area Spreadsheet */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-base text-foreground">Practice Workspace</span>
                      <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Spreadsheet Editor
                      </span>
                    </div>
                    <PracticeArea />
                  </div>

                  {/* Recent Activity Log (Below Practice Area) */}
                  <div className="bg-card text-card-foreground border border-border p-5 rounded-custom shadow-soft space-y-4 font-sans">
                    <span className="font-bold text-sm text-foreground block">Recent Activity Log</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Last Lesson */}
                      <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-primary">
                          <Check className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] text-muted font-bold uppercase tracking-wider block">Last Completed Lesson</span>
                          <span className="text-xs font-extrabold text-foreground truncate block mt-0.5">
                            {completedLessonIds.length > 0 
                              ? (lessonsData[completedLessonIds[completedLessonIds.length - 1]]?.title || 'Grid Formulas') 
                              : 'No lessons completed yet'}
                          </span>
                        </div>
                      </div>

                      {/* Last Practice */}
                      <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600">
                          <Target className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] text-muted font-bold uppercase tracking-wider block">Last Practice Run</span>
                          <span className="text-xs font-extrabold text-foreground truncate block mt-0.5">
                            {spreadsheet.taskCompleted 
                              ? `Solved ${spreadsheet.activeSheet} Task (${spreadsheet.activeCell})`
                              : `Active in ${spreadsheet.activeSheet} Cell ${spreadsheet.activeCell}`}
                          </span>
                        </div>
                      </div>

                      {/* Recent Achievement */}
                      <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600">
                          <Award className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] text-muted font-bold uppercase tracking-wider block">Recent Achievement</span>
                          <span className="text-xs font-extrabold text-foreground truncate block mt-0.5">
                            {achievements.filter(a => a.unlocked).length > 0
                              ? (achievements.filter(a => a.unlocked)[0]?.name || 'Fast Learner')
                              : 'No achievements unlocked yet'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 30% Right Sidebar */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Top: Progress Card */}
                  <ProgressRingCard />

                  {/* Middle: Today's Mission */}
                  <div className="space-y-3 font-sans">
                    <span className="font-bold text-sm text-foreground block">Today's Mission</span>
                    <div className="bg-card text-card-foreground border border-border p-5 rounded-custom shadow-sm flex flex-col justify-between gap-4 relative">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border text-emerald-600 bg-emerald-500/10 border-emerald-500/20">
                          Active Goal
                        </span>
                        <span className="text-[10px] font-bold text-amber-500 flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 fill-current" />
                          +{activeMissionObj.xpReward} XP
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xs font-extrabold text-foreground">{activeMissionObj.taskText}</h4>
                        <div className="flex items-center justify-between text-[10px] text-muted font-bold pt-1">
                          <span>Progress: {Math.min(dailyMissionProgress, activeMissionObj.targetCount)} / {activeMissionObj.targetCount}</span>
                          <span>{Math.round((Math.min(dailyMissionProgress, activeMissionObj.targetCount) / activeMissionObj.targetCount) * 100)}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1.5">
                          <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(Math.min(dailyMissionProgress, activeMissionObj.targetCount) / activeMissionObj.targetCount) * 100}%` }} />
                        </div>
                      </div>

                      {dailyMissionCompleted ? (
                        <div className="bg-emerald-500/10 border border-emerald-500/20 text-primary font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5">
                          <Check className="w-4 h-4 stroke-[3px]" />
                          Mission Cleared 🎉
                        </div>
                      ) : (
                        <div className="text-[10px] text-muted text-center py-1 font-semibold">
                          Earn XP by completing lessons or practice tasks
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom: Quick Stats */}
                  <div className="bg-card text-card-foreground border border-border p-5 rounded-custom shadow-soft space-y-4 font-sans">
                    <span className="font-bold text-sm text-foreground block">Quick Statistics</span>
                    <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-muted">
                      <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <span className="text-[9px] text-muted font-bold block uppercase tracking-wider">Level Rank</span>
                        <span className="text-foreground font-extrabold mt-1 block truncate text-[11px]">{user.role}</span>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <span className="text-[9px] text-muted font-bold block uppercase tracking-wider">Streak</span>
                        <span className="text-orange-600 font-extrabold mt-1 block text-[11px]">🔥 {user.streak} Days</span>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <span className="text-[9px] text-muted font-bold block uppercase tracking-wider">XP Count</span>
                        <span className="text-amber-500 font-extrabold mt-1 block text-[11px]">{user.xp} XP</span>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-border rounded-xl">
                        <span className="text-[9px] text-muted font-bold block uppercase tracking-wider">Lessons Done</span>
                        <span className="text-foreground font-extrabold mt-1 block text-[11px]">{completedLessonIds.length} resolved</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ) : activeTab === 'learn' ? (
            /* LEARN EXCEL PAGE VIEW */
            <div className="space-y-6">
              {activeLessonId ? (
                /* RENDER LESSON CONTENT VIEWER */
                <LessonViewer 
                  lessonId={activeLessonId} 
                  onBack={() => setActiveLessonId(null)} 
                />
              ) : (
                /* RENDER ROADMAP STUDY MODULES */
                <RoadmapView 
                  onSelectLesson={(lessonId) => {
                    setActiveLessonId(lessonId);
                  }} 
                />
              )}
            </div>
          ) : activeTab === 'formulas' ? (
            /* FORMULAS PAGE VIEW */
            <FormulasPageView />
          ) : activeTab === 'practice' ? (
            /* PRACTICE PAGE VIEW */
            <PracticePageView />
          ) : activeTab === 'templates' ? (
            /* TEMPLATES PAGE VIEW */
            <div className="space-y-6">
              <div className="border-b border-border pb-4">
                <h2 className="text-2xl font-bold text-foreground">SaaS Templates Library</h2>
                <p className="text-sm text-muted mt-1">Browse, view sheets and export standard corporate spreadsheet templates.</p>
              </div>
              <Projects />
            </div>
          ) : activeTab === 'exams' ? (
            /* EXAMS PAGE VIEW */
            <ExamsPageView />
          ) : activeTab === 'progress' ? (
            /* PROGRESS PAGE VIEW */
            <ProgressPageView />
          ) : activeTab === 'certificates' ? (
            /* CERTIFICATES SUB-VIEW */
            <div className="space-y-6">
              <div className="border-b border-border pb-4">
                <h2 className="text-2xl font-bold text-foreground">Certificates Registry</h2>
                <p className="text-sm text-muted mt-1">Unlock certificate PDFs automatically by reaching milestone levels on the curriculum.</p>
              </div>
              <div className="max-w-3xl mx-auto bg-card border border-border p-6 rounded-custom shadow-soft">
                <ProgressPageView />
              </div>
            </div>
          ) : activeTab === 'leaderboard' ? (
            /* LEADERBOARD VIEW */
            <div className="space-y-6 font-sans">
              <div className="border-b border-border pb-4">
                <h2 className="text-2xl font-bold text-foreground">Global Leaderboard</h2>
                <p className="text-sm text-muted mt-1">Compare your weekly XP gains against other Excel learners around the world.</p>
              </div>
              <div className="max-w-2xl mx-auto bg-card border border-border rounded-custom shadow-soft overflow-hidden">
                <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-border flex justify-between items-center text-xs font-bold text-muted animate-pulse">
                  <span>Rank & User</span>
                  <span>Total XP</span>
                </div>
                <div className="divide-y divide-border">
                  {[
                    { rank: 1, name: 'Amit Sharma', xp: 2450, isUser: false },
                    { rank: 2, name: 'Priya Patel', xp: 1980, isUser: false },
                    { rank: 3, name: 'Suyash Patil', xp: user.xp + (completedLessonIds.length * 100), isUser: true },
                    { rank: 4, name: 'Rohan Deshmukh', xp: 820, isUser: false },
                    { rank: 5, name: 'Neha Joshi', xp: 450, isUser: false },
                  ].sort((a,b) => b.xp - a.xp).map((item, idx) => (
                    <div key={item.name} className={`p-4 flex items-center justify-between text-xs transition-colors
                      ${item.isUser ? 'bg-primary/5 font-extrabold text-primary' : 'text-foreground font-semibold'}`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px]
                          ${idx === 0 ? 'bg-yellow-500/10 text-yellow-600' : ''}
                          ${idx === 1 ? 'bg-slate-300/10 text-slate-500' : ''}
                          ${idx === 2 ? 'bg-amber-600/10 text-amber-700' : ''}
                          ${idx > 2 ? 'bg-slate-100 dark:bg-slate-800 text-muted' : ''}
                        `}>
                          {idx + 1}
                        </span>
                        <span>{item.name} {item.isUser && '(You)'}</span>
                      </div>
                      <span>{item.xp} XP</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : activeTab === 'settings' ? (
            /* DYNAMIC SETTINGS AREA */
            <div className="bg-card text-card-foreground border border-border p-8 rounded-custom max-w-2xl mx-auto space-y-6 shadow-soft font-sans">
              <div>
                <h2 className="text-xl font-extrabold text-foreground">Account Settings & Sandbox Controls</h2>
                <p className="text-xs text-muted font-medium mt-1">
                  Configure your learning profile. Since Path Excel runs completely client-side, your learning milestones, completed lessons, streaks, and XP stats are stored in your browser's local cache.
                </p>
              </div>
              
              <div className="border-t border-border pt-6 space-y-4">
                <h3 className="text-sm font-extrabold text-red-600 dark:text-red-400">Danger Zone</h3>
                <p className="text-xs text-muted font-medium">Resetting progress will wipe all completed lessons, unlocked achievements, and reset your level back to Level 1.</p>
                <button 
                  onClick={() => {
                    if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-5 rounded-xl text-xs shadow-sm transition-all active:scale-[0.98] cursor-pointer"
                >
                  Reset All Learning Progress
                </button>
              </div>
            </div>
          ) : (
            /* FALLBACK VIEW */
            <div className="bg-card text-card-foreground border border-border p-8 rounded-custom text-center space-y-4 font-sans">
              <h2 className="text-xl font-bold capitalize">{activeTab.replace('-', ' ')} Area</h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                This section is configured to run under local sandboxing. All learning and streak progress details will persist automatically to local storage.
              </p>
              <button 
                onClick={() => setActiveTab('dashboard')}
                className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-4 py-2.5 rounded-xl text-xs shadow-soft transition-all"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* 3. MOBILE BOTTOM STICKY NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border flex items-center justify-around py-2 lg:hidden shadow-lg px-2">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (item.id === 'learn') {
                  setActiveLessonId(null);
                }
              }}
              className={`flex flex-col items-center gap-1.5 py-1 px-3 rounded-xl transition-all
                ${isActive 
                  ? 'text-primary font-bold bg-primary/5' 
                  : 'text-muted hover:text-foreground'}`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[10px] font-semibold tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
