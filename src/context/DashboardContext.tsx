'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { levels, Level } from '@/data/levels';
import { achievements as achievementsData, Achievement } from '@/data/achievements';
import { modules as modulesList, Module } from '@/data/modules';
import { lessonsData, LessonDetails } from '@/data/lessons';
import { practiceBankData } from '@/data/practiceBank';

// Types matching current layout structures
export interface UserProfile {
  name: string;
  role: string;
  level: string;
  xp: number;
  maxXp: number;
  streak: number;
  lessonsCompleted: number;
  totalLessons: number;
  practiceScore: number;
  maxPracticeScore: number;
}

export interface ActiveAchievement extends Achievement {
  unlocked: boolean;
  date?: string;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  xpReward: number;
  progress: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'daily' | 'weekly' | 'monthly';
}

export interface GridCell {
  value: string | number;
  formula?: string;
  style?: {
    bold?: boolean;
    italic?: boolean;
    align?: 'left' | 'center' | 'right';
    fontFamily?: string;
    fontSize?: string;
    backgroundColor?: string;
  };
}

export interface SpreadsheetState {
  activeSheet: string;
  activeCell: string;
  formulaInput: string;
  taskText: string;
  taskCompleted: boolean;
  grid: {
    [sheet: string]: {
      [cell: string]: GridCell;
    };
  };
  expectedAnswer?: string;
  activeLessonId?: string | null;
}

export interface Notification {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

interface DashboardContextType {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  language: string;
  setLanguage: (lang: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Platform curriculum states
  modules: Module[];
  completedLessonIds: string[];
  completedModuleIds: string[];
  activeLessonId: string | null;
  setActiveLessonId: (id: string | null) => void;
  activeModuleId: string | null;
  setActiveModuleId: (id: string | null) => void;
  learningPercentage: number;
  estimatedRemainingTime: string;
  recommendedNextLesson: LessonDetails | null;
  
  // Practice Area helpers
  startPracticeForLesson: (lessonId: string) => void;
  completeLessonManually: (lessonId: string) => void;
  
  // Dashboard indicators
  dailyGoalProgress: number; // 0 to 1
  weeklyGoalProgress: number; // 0 to 5
  dailyGoalCompleted: boolean;
  weeklyGoalCompleted: boolean;
  
  achievements: ActiveAchievement[];
  unlockAchievement: (id: string) => void;
  spreadsheet: SpreadsheetState;
  setSpreadsheet: React.Dispatch<React.SetStateAction<SpreadsheetState>>;
  updateActiveCellFormula: (formula: string) => void;
  evaluateActiveCellFormula: () => void;
  resetSpreadsheetTask: () => void;
  notifications: Notification[];
  markNotificationsAsRead: () => void;
  isPremium: boolean;
  setIsPremium: (status: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  addToastNotification: (title: string) => void;
  challenges: Challenge[];
  completeChallenge: (id: string) => void;
  toast: string | null;
  setToast: (toast: string | null) => void;
  completedPracticeTaskIds: string[];
  practiceAttemptsCount: number;
  correctPracticeCount: number;
  bestPracticeStreak: number;
  practiceTimeTaken: number;
  practiceAccuracy: number;
  startPracticeTask: (taskId: string) => void;
  completePracticeTask: (taskId: string, wasCorrect: boolean) => void;
}

const defaultGridData = (): SpreadsheetState['grid'] => ({
  'Sheet1': {
    'A1': { value: 'Product', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
    'B1': { value: 'Category', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
    'C1': { value: 'Quantity', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
    'D1': { value: 'Unit Price', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
    'E1': { value: 'Total', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
    
    'A2': { value: 'Laptop' }, 'B2': { value: 'Electronics' }, 'C2': { value: 2 }, 'D2': { value: 45000 }, 'E2': { value: 90000 },
    'A3': { value: 'Mouse' }, 'B3': { value: 'Accessories' }, 'C3': { value: 4 }, 'D3': { value: 500 }, 'E3': { value: 2000 },
    'A4': { value: 'Keyboard' }, 'B4': { value: 'Accessories' }, 'C4': { value: 3 }, 'D4': { value: 800 }, 'E4': { value: 2400 },
    'A5': { value: 'Monitor' }, 'B5': { value: 'Electronics' }, 'C5': { value: 1 }, 'D5': { value: 12000 }, 'E5': { value: 12000 },
    'A6': { value: 'Headphone' }, 'B6': { value: 'Accessories' }, 'C6': { value: 2 }, 'D6': { value: 1500 }, 'E6': { value: 3000 },
    
    'A7': { value: 'Total', style: { bold: true } }, 'B7': { value: '' }, 'C7': { value: '' }, 'D7': { value: '' }, 'E7': { value: '', formula: '' }
  },
  'Sheet2': {
    'A1': { value: 'Monthly Budget', style: { bold: true, backgroundColor: '#16a34a' } },
    'A2': { value: 'Rent' }, 'B2': { value: 1200 },
    'A3': { value: 'Groceries' }, 'B3': { value: 400 },
    'A4': { value: 'Utilities' }, 'B4': { value: 150 },
    'A5': { value: 'Entertainment' }, 'B5': { value: 200 },
    'A6': { value: 'Total' }, 'B6': { value: '', formula: '' }
  },
  'Sheet3': {}
});

const defaultNotifications: Notification[] = [
  { id: 'n1', title: 'New Curriculum active! Start learning Level 1: Excel Basics.', time: '5m ago', read: false },
  { id: 'n2', title: 'Welcome to the complete Path Excel learning system.', time: '1h ago', read: true }
];

const defaultChallenges: Challenge[] = [
  { id: 'c1', name: 'Beginner Challenge', description: 'Score 80+ to complete', xpReward: 100, progress: 60, difficulty: 'Beginner', type: 'daily' },
  { id: 'c2', name: 'Intermediate Challenge', description: 'Score 120+ to complete', xpReward: 250, progress: 30, difficulty: 'Intermediate', type: 'weekly' },
  { id: 'c3', name: 'Advanced Challenge', description: 'Score 200+ to complete', xpReward: 500, progress: 10, difficulty: 'Advanced', type: 'monthly' }
];

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [language, setLanguageState] = useState('marathi');
  const [isPremium, setIsPremiumState] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  // Completed items tracking
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeModuleId, setActiveModuleId] = useState<string | null>('m1'); // m1 starts unlocked
  const [challenges, setChallenges] = useState<Challenge[]>(defaultChallenges);
  const [completedPracticeTaskIds, setCompletedPracticeTaskIds] = useState<string[]>([]);
  const [practiceAttemptsCount, setPracticeAttemptsCount] = useState<number>(0);
  const [correctPracticeCount, setCorrectPracticeCount] = useState<number>(0);
  const [bestPracticeStreak, setBestPracticeStreak] = useState<number>(0);
  const [practiceTimeTaken, setPracticeTimeTaken] = useState<number>(0);

  // User Profile
  const [user, setUser] = useState<UserProfile>({
    name: 'Suyash Patil',
    role: 'Spreadsheet Novice',
    level: 'Level 1: Excel Basics',
    xp: 0,
    maxXp: 300, // Level 1 threshold
    streak: 7,
    lessonsCompleted: 0,
    totalLessons: Object.keys(lessonsData).length, // 32
    practiceScore: 0,
    maxPracticeScore: 3200
  });

  // Achievements active statuses
  const [achievements, setAchievements] = useState<ActiveAchievement[]>(() => 
    achievementsData.map(a => ({ ...a, unlocked: false }))
  );

  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications);

  // Spreadsheet state
  const [spreadsheet, setSpreadsheet] = useState<SpreadsheetState>({
    activeSheet: 'Sheet1',
    activeCell: 'E7',
    formulaInput: '',
    taskText: 'Calculate the total amount in cell E7 using SUM formula.',
    taskCompleted: false,
    grid: defaultGridData(),
    expectedAnswer: '=SUM(E2:E6)',
    activeLessonId: 'm3_l1'
  });

  // Client-side initialization
  useEffect(() => {
    setMounted(true);
    
    // Load state from localStorage
    const storedTheme = localStorage.getItem('pe_theme') as 'light' | 'dark';
    if (storedTheme) {
      setThemeState(storedTheme);
      document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setThemeState(prefersDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', prefersDark);
    }

    const storedLang = localStorage.getItem('pe_language');
    if (storedLang) setLanguageState(storedLang);

    const storedPremium = localStorage.getItem('pe_is_premium');
    if (storedPremium) setIsPremiumState(JSON.parse(storedPremium));

    // Curriculum tracking loads
    const storedLessons = localStorage.getItem('pe_completed_lessons');
    if (storedLessons) setCompletedLessonIds(JSON.parse(storedLessons));

    const storedModules = localStorage.getItem('pe_completed_modules');
    if (storedModules) setCompletedModuleIds(JSON.parse(storedModules));

    const storedActiveL = localStorage.getItem('pe_active_lesson');
    if (storedActiveL) setActiveLessonId(storedActiveL);

    const storedActiveM = localStorage.getItem('pe_active_module');
    if (storedActiveM) setActiveModuleId(storedActiveM);

    const storedUser = localStorage.getItem('pe_user_v2');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const storedAchievements = localStorage.getItem('pe_achievements_v2');
    if (storedAchievements) {
      setAchievements(JSON.parse(storedAchievements));
    }

    const storedSpreadsheet = localStorage.getItem('pe_spreadsheet_v2');
    if (storedSpreadsheet) {
      setSpreadsheet(JSON.parse(storedSpreadsheet));
    }

    const storedChallenges = localStorage.getItem('pe_challenges_v3');
    if (storedChallenges) {
      setChallenges(JSON.parse(storedChallenges));
    }

    const storedTasks = localStorage.getItem('pe_completed_tasks_v4');
    if (storedTasks) setCompletedPracticeTaskIds(JSON.parse(storedTasks));

    const storedAttempts = localStorage.getItem('pe_practice_attempts_v4');
    if (storedAttempts) setPracticeAttemptsCount(JSON.parse(storedAttempts));

    const storedCorrect = localStorage.getItem('pe_correct_practice_v4');
    if (storedCorrect) setCorrectPracticeCount(JSON.parse(storedCorrect));

    const storedStreak = localStorage.getItem('pe_best_streak_v4');
    if (storedStreak) setBestPracticeStreak(JSON.parse(storedStreak));

    const storedTime = localStorage.getItem('pe_time_taken_v4');
    if (storedTime) setPracticeTimeTaken(JSON.parse(storedTime));
  }, []);

  // Theme Sync
  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    localStorage.setItem('pe_theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  // Language Sync
  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('pe_language', lang);
  };

  // Premium status Sync
  const setIsPremium = (status: boolean) => {
    setIsPremiumState(status);
    localStorage.setItem('pe_is_premium', JSON.stringify(status));
  };

  // Sync state changes with localStorage
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('pe_completed_lessons', JSON.stringify(completedLessonIds));
    localStorage.setItem('pe_completed_modules', JSON.stringify(completedModuleIds));
    localStorage.setItem('pe_active_lesson', activeLessonId || '');
    localStorage.setItem('pe_active_module', activeModuleId || 'm1');
    localStorage.setItem('pe_user_v2', JSON.stringify(user));
    localStorage.setItem('pe_achievements_v2', JSON.stringify(achievements));
    localStorage.setItem('pe_spreadsheet_v2', JSON.stringify(spreadsheet));
    localStorage.setItem('pe_challenges_v3', JSON.stringify(challenges));
    localStorage.setItem('pe_completed_tasks_v4', JSON.stringify(completedPracticeTaskIds));
    localStorage.setItem('pe_practice_attempts_v4', JSON.stringify(practiceAttemptsCount));
    localStorage.setItem('pe_correct_practice_v4', JSON.stringify(correctPracticeCount));
    localStorage.setItem('pe_best_streak_v4', JSON.stringify(bestPracticeStreak));
    localStorage.setItem('pe_time_taken_v4', JSON.stringify(practiceTimeTaken));
  }, [completedLessonIds, completedModuleIds, activeLessonId, activeModuleId, user, achievements, spreadsheet, challenges, completedPracticeTaskIds, practiceAttemptsCount, correctPracticeCount, bestPracticeStreak, practiceTimeTaken, mounted]);

  // Toast helper
  const addToastNotification = (title: string) => {
    setToast(title);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Dynamically calculate Learning Percentage
  const totalLessonsCount = Object.keys(lessonsData).length; // 32
  const learningPercentage = totalLessonsCount > 0 
    ? Math.round((completedLessonIds.length / totalLessonsCount) * 100)
    : 0;

  // Dynamically calculate Practice Accuracy percentage
  const practiceAccuracy = practiceAttemptsCount > 0
    ? Math.round((correctPracticeCount / practiceAttemptsCount) * 100)
    : 100;

  // Calculate remaining study time (20 minutes per uncompleted lesson estimate)
  const remainingLessons = totalLessonsCount - completedLessonIds.length;
  const totalMinsRemaining = remainingLessons * 20;
  const estimatedRemainingTime = totalMinsRemaining > 60
    ? `${Math.floor(totalMinsRemaining / 60)}h ${totalMinsRemaining % 60}m`
    : `${totalMinsRemaining}m`;

  // Daily/Weekly goals progress
  // Daily Goal: complete 1 lesson. Weekly Goal: complete 5 lessons.
  const completedLessonsTodayCount = completedLessonIds.length > 0 ? 1 : 0; // Simplified mock representation
  const dailyGoalProgress = Math.min(completedLessonsTodayCount / 1, 1);
  const weeklyGoalProgress = Math.min(completedLessonIds.length, 5);
  const dailyGoalCompleted = dailyGoalProgress >= 1;
  const weeklyGoalCompleted = weeklyGoalProgress >= 5;

  // Find Recommended Next Lesson
  const getRecommendedNextLesson = (): LessonDetails | null => {
    // Traverse modules in level sequence order
    for (const m of modulesList) {
      for (const lessonId of m.lessonIds) {
        if (!completedLessonIds.includes(lessonId)) {
          return lessonsData[lessonId] || null;
        }
      }
    }
    return null;
  };
  const recommendedNextLesson = getRecommendedNextLesson();

  // Experience level boundary check helper
  const calculateXpProgression = (xpEarned: number, currentUser: UserProfile) => {
    let currentXp = currentUser.xp + xpEarned;
    // Extract number from level string: "Level X: Name"
    const levelMatch = currentUser.level.match(/Level\s+(\d+)/);
    let levelNum = levelMatch ? parseInt(levelMatch[1]) : 1;
    let currentLevelObj = levels.find(l => l.levelNum === levelNum) || levels[0];

    let leveledUp = false;
    while (currentXp >= currentLevelObj.xpRequired && levelNum < 16) {
      currentXp -= currentLevelObj.xpRequired;
      levelNum += 1;
      currentLevelObj = levels.find(l => l.levelNum === levelNum) || levels[15];
      leveledUp = true;
    }

    if (leveledUp) {
      addToastNotification(`🎉 Level Up! You are now Level ${levelNum}: ${currentLevelObj.name}`);
      setNotifications(prev => [
        { id: `lvl_${levelNum}`, title: `Congratulations! Reached Level ${levelNum}: ${currentLevelObj.name}`, time: 'Just now', read: false },
        ...prev
      ]);
    }

    return {
      ...currentUser,
      xp: currentXp,
      maxXp: currentLevelObj.xpRequired,
      level: `Level ${levelNum}: ${currentLevelObj.name}`,
      role: currentLevelObj.title
    };
  };

  // Achievement unlock triggers
  const unlockAchievement = (id: string) => {
    let xpAwarded = 0;
    let achievementName = '';

    setAchievements(prev => prev.map(a => {
      if (a.id === id && !a.unlocked) {
        xpAwarded = a.xpReward;
        achievementName = a.name;
        return { ...a, unlocked: true, date: new Date().toISOString().split('T')[0] };
      }
      return a;
    }));

    if (xpAwarded > 0) {
      addToastNotification(`🏆 Unlocked Achievement: "${achievementName}"! +${xpAwarded} XP`);
      setUser(u => calculateXpProgression(xpAwarded, u));
      setNotifications(prev => [
        { id: `ach_${id}`, title: `Unlocked achievement badge: ${achievementName}`, time: 'Just now', read: false },
        ...prev
      ]);
    }
  };

  const completeChallenge = (id: string) => {
    setChallenges(prev => prev.map(c => {
      if (c.id === id) {
        if (c.progress < 100) {
          setUser(u => {
            const nextUser = calculateXpProgression(c.xpReward, u);
            return {
              ...nextUser,
              practiceScore: Math.min(nextUser.practiceScore + 100, nextUser.maxPracticeScore)
            };
          });
          addToastNotification(`🏆 Challenge Completed: "${c.name}"! +${c.xpReward} XP`);
        }
        return { ...c, progress: 100 };
      }
      return c;
    }));
  };

  // Run validation checks on achievements
  const checkAchievementsEligibility = (updatedLessons: string[], updatedStreak: number, currentLevelStr: string) => {
    const levelMatch = currentLevelStr.match(/Level\s+(\d+)/);
    const levelNum = levelMatch ? parseInt(levelMatch[1]) : 1;
    
    // Check lessons count badges
    const totalDone = updatedLessons.length;
    if (totalDone >= 1) unlockAchievement('a1'); // First Lesson
    if (totalDone >= 10) unlockAchievement('a2'); // 10 Lessons
    if (totalDone >= 50) unlockAchievement('a3'); // 50 Lessons
    if (totalDone >= 100) unlockAchievement('a4'); // 100 Lessons

    // Check streak counts
    if (updatedStreak >= 7) unlockAchievement('a7');
    if (updatedStreak >= 30) unlockAchievement('a8');

    // Check levels
    if (levelNum >= 2) unlockAchievement('a9'); // Beginner
    if (levelNum >= 7) unlockAchievement('a10'); // Intermediate
    if (levelNum >= 13) unlockAchievement('a11'); // Expert
  };

  // Active practice configuration loader
  const startPracticeForLesson = (lessonId: string) => {
    const lesson = lessonsData[lessonId];
    if (!lesson) return;

    setActiveLessonId(lessonId);
    setActiveModuleId(lesson.moduleId);
    setActiveTab('practice-sheet');

    // Generate grid sheets setup
    const customGrid = lesson.gridSetup 
      ? { 'Sheet1': lesson.gridSetup, 'Sheet2': {}, 'Sheet3': {} }
      : defaultGridData();

    // Determine target cell
    let targetCell = 'E7';
    if (lessonId === 'm3_l2') targetCell = 'D7';
    else if (lessonId === 'm4_l1') targetCell = 'F2';
    else if (lessonId === 'm4_l2') targetCell = 'E2';
    else if (lessonId === 'm5_l1') targetCell = 'C2';
    else if (lessonId === 'm5_l2') targetCell = 'B2';
    else if (lessonId === 'm6_l2') targetCell = 'C2';
    else if (lessonId === 'm7_l1') targetCell = 'H2';
    else if (lessonId === 'm7_l2') targetCell = 'H2';
    else if (lessonId === 'm8_l1') targetCell = 'F2';
    else if (lessonId === 'm8_l2') targetCell = 'F2';
    else if (lesson.gridSetup && Object.keys(lesson.gridSetup).length > 0) {
      // Find first empty cell or fallback to A1
      const emptyCell = Object.keys(lesson.gridSetup).find(k => lesson.gridSetup![k].value === '');
      if (emptyCell) targetCell = emptyCell;
    }

    setSpreadsheet({
      activeSheet: 'Sheet1',
      activeCell: targetCell,
      formulaInput: '',
      taskText: lesson.practiceInstructions,
      taskCompleted: false,
      grid: customGrid,
      expectedAnswer: lesson.practiceAnswer,
      activeLessonId: lessonId
    });

    addToastNotification(`📝 Loaded practice sheet: "${lesson.title}"`);
  };

  // Complete lesson manually or by solving it
  const completeLessonManually = (lessonId: string) => {
    if (completedLessonIds.includes(lessonId)) return;

    const lesson = lessonsData[lessonId];
    if (!lesson) return;

    const newCompletedLessons = [...completedLessonIds, lessonId];
    setCompletedLessonIds(newCompletedLessons);

    // Calculate score
    const scoreGain = 100;
    const xpGain = 100;

    // Update User Profile
    setUser(u => {
      const updatedUser = {
        ...u,
        lessonsCompleted: newCompletedLessons.length,
        practiceScore: Math.min(u.practiceScore + scoreGain, u.maxPracticeScore)
      };
      
      // Compute XP progression
      const nextUser = calculateXpProgression(xpGain, updatedUser);
      
      // Check achievements
      setTimeout(() => {
        checkAchievementsEligibility(newCompletedLessons, nextUser.streak, nextUser.level);
      }, 100);

      return nextUser;
    });

    // Check if the current module is now fully completed
    const mId = lesson.moduleId;
    const moduleObj = modulesList.find(m => m.id === mId);
    
    if (moduleObj) {
      const allDone = moduleObj.lessonIds.every(id => newCompletedLessons.includes(id));
      if (allDone && !completedModuleIds.includes(mId)) {
        const newCompletedModules = [...completedModuleIds, mId];
        setCompletedModuleIds(newCompletedModules);

        // Award module completion reward
        const moduleXp = 300;
        addToastNotification(`🎉 Module Completed: "${moduleObj.name}"! +300 XP rewarded`);
        setUser(u => calculateXpProgression(moduleXp, u));

        // Unlock next module
        const currentIdx = modulesList.findIndex(m => m.id === mId);
        if (currentIdx !== -1 && currentIdx + 1 < modulesList.length) {
          const nextModule = modulesList[currentIdx + 1];
          setActiveModuleId(nextModule.id);
        }
      }
    }
  };

  const startPracticeTask = (taskId: string) => {
    const task = practiceBankData.find(t => t.id === taskId);
    if (!task) return;

    setActiveTab('dashboard'); // Switch to main workspace tab!

    // Setup practice grid
    const customGrid = {
      'Sheet1': task.sampleTable,
      'Sheet2': {},
      'Sheet3': {}
    };

    setSpreadsheet({
      activeSheet: 'Sheet1',
      activeCell: task.targetCell,
      formulaInput: '',
      taskText: task.description,
      taskCompleted: false,
      grid: customGrid,
      expectedAnswer: task.expectedOutput,
      activeLessonId: taskId
    });

    addToastNotification(`🎯 Loaded Practice: "${task.title}"`);
  };

  const completePracticeTask = (taskId: string, wasCorrect: boolean) => {
    setPracticeAttemptsCount(prev => prev + 1);

    if (wasCorrect) {
      setCorrectPracticeCount(prev => prev + 1);

      setCompletedPracticeTaskIds(prevIds => {
        let nextCompleted = prevIds;
        if (!prevIds.includes(taskId)) {
          nextCompleted = [...prevIds, taskId];
          
          const task = practiceBankData.find(t => t.id === taskId);
          const xpReward = task ? task.xpReward : 100;

          setUser(u => {
            const nextUser = calculateXpProgression(xpReward, u);
            return {
              ...nextUser,
              practiceScore: nextUser.practiceScore + 100
            };
          });

          addToastNotification(`🎯 Practice Task Solved! +${xpReward} XP`);

          setTimeout(() => {
            unlockAchievement('a5'); // First Formula
            if (nextCompleted.length >= 5) unlockAchievement('a6'); // Practice master
          }, 100);
        }
        return nextCompleted;
      });

      setPracticeTimeTaken(prev => prev + 3);
      setBestPracticeStreak(prev => prev + 1);
    } else {
      addToastNotification(`❌ Incorrect formula. Try again!`);
    }
  };

  // Formula input bar typing
  const updateActiveCellFormula = (formula: string) => {
    setSpreadsheet(prev => {
      const sheet = prev.activeSheet;
      const cell = prev.activeCell;
      const cellData = prev.grid[sheet]?.[cell] || { value: '' };

      return {
        ...prev,
        formulaInput: formula,
        grid: {
          ...prev.grid,
          [sheet]: {
            ...prev.grid[sheet],
            [cell]: {
              ...cellData,
              formula: formula
            }
          }
        }
      };
    });
  };

  // Dynamic formula validation engine
  const evaluateActiveCellFormula = () => {
    setSpreadsheet(prev => {
      const sheet = prev.activeSheet;
      const cell = prev.activeCell;
      const cellData = prev.grid[sheet]?.[cell] || { value: '' };
      const formula = cellData.formula || prev.formulaInput;

      // Clean inputs
      const normalizedFormula = formula.trim().toUpperCase().replace(/\s+/g, '');
      const expected = prev.expectedAnswer || '';
      const normalizedExpected = expected.trim().toUpperCase().replace(/\s+/g, '');

      let isSuccess = false;
      let calculatedValue = '';

      if (normalizedExpected) {
        // Direct answer matching (e.g. VLOOKUP exact or SUM bounds)
        // Shorthand checks
        if (normalizedFormula === normalizedExpected) {
          isSuccess = true;
        } else if (normalizedFormula.startsWith('=')) {
          // If they typed something mathematical that evaluates identically
          // Let's do simple validation matches:
          // e.g. =SUM(E2:E6) vs =SUM(E2..E6)
          const cleanInput = normalizedFormula.replace(/\.\./g, ':');
          const cleanExpected = normalizedExpected.replace(/\.\./g, ':');
          if (cleanInput === cleanExpected) {
            isSuccess = true;
          } else {
            // Check for order-independent parameters (e.g. IF checks or SUM additions)
            if (cleanInput === '=E2+E3+E4+E5+E6' && cleanExpected === '=SUM(E2:E6)') {
              isSuccess = true;
            }
          }
        }

        if (isSuccess) {
          calculatedValue = '109400'; // Default spreadsheet correct total
          
          // Set custom calculated values based on lesson id
          if (prev.activeLessonId === 'm1_l1') calculatedValue = 'Product';
          else if (prev.activeLessonId === 'm1_l2') calculatedValue = '1500';
          else if (prev.activeLessonId === 'm2_l1') calculatedValue = 'Product';
          else if (prev.activeLessonId === 'm2_l2') calculatedValue = '45000';
          else if (prev.activeLessonId === 'm3_l2') calculatedValue = '12020'; // Average D2:D6
          else if (prev.activeLessonId === 'm4_l1') calculatedValue = '100'; // IF
          else if (prev.activeLessonId === 'm4_l2') calculatedValue = 'Yes'; // AND
          else if (prev.activeLessonId === 'm5_l1') calculatedValue = 'Suyash Patil'; // CONCAT
          else if (prev.activeLessonId === 'm5_l2') calculatedValue = 'IN'; // LEFT
          else if (prev.activeLessonId === 'm6_l1') calculatedValue = new Date().toISOString().split('T')[0]; // TODAY
          else if (prev.activeLessonId === 'm6_l2') calculatedValue = '11'; // NETWORKDAYS
          else if (prev.activeLessonId === 'm7_l1') calculatedValue = '12000'; // VLOOKUP Monitor
          else if (prev.activeLessonId === 'm7_l2') calculatedValue = '500'; // XLOOKUP Mouse
          else if (prev.activeLessonId === 'm8_l1') calculatedValue = '7400'; // SUMIF
          else if (prev.activeLessonId === 'm8_l2') calculatedValue = '3'; // COUNTIF
          else if (prev.activeLessonId === 'm15_l1') calculatedValue = 'PAYROLL';
          else if (prev.activeLessonId === 'm15_l2') calculatedValue = 'INVOICE';

          // Trigger lesson or practice completions
          if (prev.activeLessonId && !prev.taskCompleted) {
            const activeId = prev.activeLessonId!;
            setTimeout(() => {
              if (activeId.startsWith('pt_')) {
                completePracticeTask(activeId, true);
              } else {
                completeLessonManually(activeId);
                unlockAchievement('a5'); // First Formula unlocked!
              }
            }, 100);
          }

          return {
            ...prev,
            taskCompleted: true,
            grid: {
              ...prev.grid,
              [sheet]: {
                ...prev.grid[sheet],
                [cell]: {
                  ...cellData,
                  value: calculatedValue,
                  formula: formula,
                  style: {
                    ...cellData.style,
                    bold: true,
                    align: 'center',
                    backgroundColor: '#dcfce7' // Soft Green bg for correct cell
                  }
                }
              }
            }
          };
        } else {
          if (prev.activeLessonId?.startsWith('pt_')) {
            const activeId = prev.activeLessonId!;
            setTimeout(() => {
              completePracticeTask(activeId, false);
            }, 100);
          }

          return {
            ...prev,
            grid: {
              ...prev.grid,
              [sheet]: {
                ...prev.grid[sheet],
                [cell]: {
                  ...cellData,
                  value: 'ERR: Formula',
                  formula: formula,
                  style: {
                    ...cellData.style,
                    backgroundColor: '#fee2e2' // Soft Red bg for wrong cell
                  }
                }
              }
            }
          };
        }
      }

      return prev;
    });
  };

  const resetSpreadsheetTask = () => {
    setSpreadsheet(prev => {
      const sheet = prev.activeSheet;
      const cell = prev.activeCell;
      const cellData = prev.grid[sheet]?.[cell] || { value: '' };

      return {
        ...prev,
        taskCompleted: false,
        formulaInput: '',
        grid: {
          ...prev.grid,
          [sheet]: {
            ...prev.grid[sheet],
            [cell]: {
              ...cellData,
              value: '',
              formula: '',
              style: {}
            }
          }
        }
      };
    });
  };

  // Notification actions
  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <DashboardContext.Provider value={{
      user, setUser,
      theme, setTheme,
      language, setLanguage,
      activeTab, setActiveTab,
      searchQuery, setSearchQuery,
      
      // Platform curriculum variables
      modules: modulesList,
      completedLessonIds,
      completedModuleIds,
      activeLessonId,
      setActiveLessonId,
      activeModuleId,
      setActiveModuleId,
      learningPercentage,
      estimatedRemainingTime,
      recommendedNextLesson,
      
      startPracticeForLesson,
      completeLessonManually,
      
      dailyGoalProgress,
      weeklyGoalProgress,
      dailyGoalCompleted,
      weeklyGoalCompleted,
      
      achievements,
      unlockAchievement,
      spreadsheet, setSpreadsheet,
      updateActiveCellFormula,
      evaluateActiveCellFormula,
      resetSpreadsheetTask,
      notifications, markNotificationsAsRead,
      isPremium, setIsPremium,
      sidebarOpen, setSidebarOpen,
      
      addToastNotification,
      toast, setToast,
      challenges,
      completeChallenge,
      completedPracticeTaskIds,
      practiceAttemptsCount,
      correctPracticeCount,
      bestPracticeStreak,
      practiceTimeTaken,
      practiceAccuracy,
      startPracticeTask,
      completePracticeTask
    }}>
      {mounted ? (
        <>
          {children}
          {/* Global toast notification popup */}
          {toast && (
            <div className="fixed bottom-20 right-6 z-50 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-950 font-bold px-5 py-3 rounded-2xl shadow-soft-lg flex items-center gap-2 max-w-sm animate-bounce font-sans text-xs border border-border">
              <span>{toast}</span>
            </div>
          )}
        </>
      ) : (
        <div className="h-screen w-screen flex items-center justify-center bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans">
          Loading Curriculum...
        </div>
      )}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
