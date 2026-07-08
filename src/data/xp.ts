'use client';

export const XP_RULES = {
  LESSON: 10,
  PRACTICE: 5,
  QUIZ: 20,
  PROJECT: 50,
  EXAM: 100
};

export interface CareerLevel {
  levelNum: number;
  name: string;
  xpRequired: number;
}

export const careerLevelsList: CareerLevel[] = [
  { levelNum: 1, name: 'Excel Beginner', xpRequired: 150 },
  { levelNum: 2, name: 'Spreadsheet Explorer', xpRequired: 300 },
  { levelNum: 3, name: 'Formula Learner', xpRequired: 500 },
  { levelNum: 4, name: 'Office Professional', xpRequired: 800 },
  { levelNum: 5, name: 'Excel Specialist', xpRequired: 1200 },
  { levelNum: 6, name: 'Excel Expert', xpRequired: 2000 }
];

export interface CareerBadge {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export const careerBadgesList: CareerBadge[] = [
  { id: 'b_first_lesson', name: 'First Lesson', description: 'Complete your first Excel lesson.', iconName: 'BookOpen' },
  { id: 'b_formula_master', name: 'Formula Master', description: 'Write and validate your first correct formula in the grid.', iconName: 'Calculator' },
  { id: 'b_practice_champion', name: 'Practice Champion', description: 'Solve 10 practice bank tasks.', iconName: 'Trophy' },
  { id: 'b_7day_streak', name: '7 Day Streak', description: 'Log in and solve tasks for 7 consecutive days.', iconName: 'Flame' },
  { id: 'b_30day_streak', name: '30 Day Streak', description: 'Log in and solve tasks for 30 consecutive days.', iconName: 'Flame' },
  { id: 'b_job_ready', name: 'Job Ready', description: 'Pass a mock job-ready screening exam.', iconName: 'Award' },
  { id: 'b_roadmap_completed', name: 'Roadmap Completed', description: 'Successfully finish all 8 weeks of your selected Career Roadmap.', iconName: 'Award' }
];
