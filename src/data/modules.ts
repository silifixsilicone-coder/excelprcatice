export interface Module {
  id: string;
  name: string;
  description: string;
  level: number;
  estTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  lessonIds: string[];
  practiceCount: number;
}

export const modules: Module[] = [
  {
    id: 'm1',
    name: 'Excel Basics',
    description: 'Master the user interface, cells, grids, and entering data.',
    level: 1,
    estTime: '30 mins',
    difficulty: 'Beginner',
    lessonIds: ['m1_l1', 'm1_l2'],
    practiceCount: 2
  },
  {
    id: 'm2',
    name: 'Formatting',
    description: 'Style your sheets with borders, alignments, and number formats.',
    level: 2,
    estTime: '45 mins',
    difficulty: 'Beginner',
    lessonIds: ['m2_l1', 'm2_l2'],
    practiceCount: 2
  },
  {
    id: 'm3',
    name: 'Basic Formulas',
    description: 'Calculate aggregates using SUM, AVERAGE, MIN, and MAX.',
    level: 3,
    estTime: '40 mins',
    difficulty: 'Beginner',
    lessonIds: ['m3_l1', 'm3_l2'],
    practiceCount: 2
  },
  {
    id: 'm4',
    name: 'Logical Formulas',
    description: 'Evaluate conditions dynamically using IF, AND, and OR.',
    level: 4,
    estTime: '1 hour',
    difficulty: 'Intermediate',
    lessonIds: ['m4_l1', 'm4_l2'],
    practiceCount: 2
  },
  {
    id: 'm5',
    name: 'Text Functions',
    description: 'Slice, clean, and combine text fields like a pro.',
    level: 5,
    estTime: '50 mins',
    difficulty: 'Intermediate',
    lessonIds: ['m5_l1', 'm5_l2'],
    practiceCount: 2
  },
  {
    id: 'm6',
    name: 'Date & Time',
    description: 'Track deadlines, schedules, and elapsed durations.',
    level: 6,
    estTime: '45 mins',
    difficulty: 'Intermediate',
    lessonIds: ['m6_l1', 'm6_l2'],
    practiceCount: 2
  },
  {
    id: 'm7',
    name: 'Lookup Functions',
    description: 'Search and link data using VLOOKUP and modern XLOOKUP.',
    level: 7,
    estTime: '1.5 hours',
    difficulty: 'Intermediate',
    lessonIds: ['m7_l1', 'm7_l2'],
    practiceCount: 2
  },
  {
    id: 'm8',
    name: 'Math & Statistical',
    description: 'Perform advanced calculations like SUMIFS and COUNTIFS.',
    level: 8,
    estTime: '1 hour',
    difficulty: 'Intermediate',
    lessonIds: ['m8_l1', 'm8_l2'],
    practiceCount: 2
  },
  {
    id: 'm9',
    name: 'Data Handling',
    description: 'Sort, filter, and clean messy corporate tables.',
    level: 9,
    estTime: '55 mins',
    difficulty: 'Intermediate',
    lessonIds: ['m9_l1', 'm9_l2'],
    practiceCount: 2
  },
  {
    id: 'm10',
    name: 'Conditional Formatting',
    description: 'Highlight cells dynamically based on comparative rules.',
    level: 10,
    estTime: '45 mins',
    difficulty: 'Intermediate',
    lessonIds: ['m10_l1', 'm10_l2'],
    practiceCount: 2
  },
  {
    id: 'm11',
    name: 'Data Validation',
    description: 'Enforce inputs and construct clean drop-down selectors.',
    level: 11,
    estTime: '40 mins',
    difficulty: 'Intermediate',
    lessonIds: ['m11_l1', 'm11_l2'],
    practiceCount: 2
  },
  {
    id: 'm12',
    name: 'Charts',
    description: 'Visualize data trendlines with column, bar, and combined axes.',
    level: 12,
    estTime: '1 hour',
    difficulty: 'Intermediate',
    lessonIds: ['m12_l1', 'm12_l2'],
    practiceCount: 2
  },
  {
    id: 'm13',
    name: 'Pivot Tables',
    description: 'Aggregate thousands of rows using dynamic pivot grids.',
    level: 13,
    estTime: '1.5 hours',
    difficulty: 'Advanced',
    lessonIds: ['m13_l1', 'm13_l2'],
    practiceCount: 2
  },
  {
    id: 'm14',
    name: 'Dashboard & MIS',
    description: 'Construct executive visual reports with dynamic filters.',
    level: 14,
    estTime: '2 hours',
    difficulty: 'Advanced',
    lessonIds: ['m14_l1', 'm14_l2'],
    practiceCount: 2
  },
  {
    id: 'm15',
    name: 'Job Ready Projects',
    description: 'Build production payroll calculators and invoice templates.',
    level: 15,
    estTime: '2.5 hours',
    difficulty: 'Advanced',
    lessonIds: ['m15_l1', 'm15_l2'],
    practiceCount: 2
  },
  {
    id: 'm16',
    name: 'Interview Preparation',
    description: 'Tackle speed tests, scenarios, and standard screening questions.',
    level: 16,
    estTime: '2 hours',
    difficulty: 'Advanced',
    lessonIds: ['m16_l1', 'm16_l2'],
    practiceCount: 2
  }
];
