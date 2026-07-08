'use client';

export interface DailyMission {
  id: string;
  taskText: string;
  xpReward: number;
  targetCount: number;
  type: 'lessons' | 'practice' | 'xp' | 'challenge';
}

export const dailyMissionsData: DailyMission[] = [
  {
    id: 'm_lessons',
    taskText: 'Complete 2 Lessons',
    xpReward: 30,
    targetCount: 2,
    type: 'lessons'
  },
  {
    id: 'm_practice',
    taskText: 'Solve 5 Practice Questions',
    xpReward: 40,
    targetCount: 5,
    type: 'practice'
  },
  {
    id: 'm_xp',
    taskText: 'Earn 50 XP in a single run',
    xpReward: 50,
    targetCount: 50,
    type: 'xp'
  },
  {
    id: 'm_challenge',
    taskText: 'Finish Today\'s Challenge task',
    xpReward: 60,
    targetCount: 1,
    type: 'challenge'
  }
];
