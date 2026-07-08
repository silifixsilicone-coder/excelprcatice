export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: 'Award' | 'Zap' | 'Target' | 'FolderGit' | 'Trophy' | 'BookOpen' | 'Calculator' | 'TrendingUp' | 'Shield';
  requirementType: 'lessons' | 'streak' | 'formulas' | 'level' | 'projects';
  requirementValue: number;
  xpReward: number;
}

export const achievements: Achievement[] = [
  {
    id: 'a1',
    name: 'First Lesson',
    description: 'Complete your first interactive Excel lesson.',
    icon: 'BookOpen',
    requirementType: 'lessons',
    requirementValue: 1,
    xpReward: 50
  },
  {
    id: 'a2',
    name: '10 Lessons Complete',
    description: 'Complete 10 interactive lessons.',
    icon: 'TrendingUp',
    requirementType: 'lessons',
    requirementValue: 10,
    xpReward: 150
  },
  {
    id: 'a3',
    name: '50 Lessons Complete',
    description: 'Complete 50 interactive lessons.',
    icon: 'Trophy',
    requirementType: 'lessons',
    requirementValue: 50,
    xpReward: 500
  },
  {
    id: 'a4',
    name: '100 Lessons Complete',
    description: 'Complete 100 interactive lessons for ultimate mastery.',
    icon: 'Shield',
    requirementType: 'lessons',
    requirementValue: 100,
    xpReward: 1000
  },
  {
    id: 'a5',
    name: 'First Formula',
    description: 'Write your first correct spreadsheet formula.',
    icon: 'Calculator',
    requirementType: 'formulas',
    requirementValue: 1,
    xpReward: 100
  },
  {
    id: 'a6',
    name: 'First Project',
    description: 'Complete a real-world downloadable template sheet.',
    icon: 'FolderGit',
    requirementType: 'projects',
    requirementValue: 1,
    xpReward: 200
  },
  {
    id: 'a7',
    name: '7 Day Streak',
    description: 'Keep up your learning streak for 7 consecutive days.',
    icon: 'Zap',
    requirementType: 'streak',
    requirementValue: 7,
    xpReward: 250
  },
  {
    id: 'a8',
    name: '30 Day Streak',
    description: 'Learn every day for 30 consecutive days.',
    icon: 'Zap',
    requirementType: 'streak',
    requirementValue: 30,
    xpReward: 600
  },
  {
    id: 'a9',
    name: 'Excel Beginner',
    description: 'Reach Level 2 in the learning roadmap.',
    icon: 'Award',
    requirementType: 'level',
    requirementValue: 2,
    xpReward: 100
  },
  {
    id: 'a10',
    name: 'Excel Intermediate',
    description: 'Reach Level 7 (Lookup Functions) in the learning roadmap.',
    icon: 'Award',
    requirementType: 'level',
    requirementValue: 7,
    xpReward: 300
  },
  {
    id: 'a11',
    name: 'Excel Expert',
    description: 'Reach Level 13 (Pivot Tables) in the learning roadmap.',
    icon: 'Award',
    requirementType: 'level',
    requirementValue: 13,
    xpReward: 500
  }
];
