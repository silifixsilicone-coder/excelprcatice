'use client';

export interface WeekItem {
  weekNum: number;
  title: string;
  description: string;
  lessonIds: string[]; // references lessonsData keys (e.g. 'm3_l1')
  practiceTaskId?: string; // references practiceBankData keys (e.g. 'pt_3_beg_prac')
  examLessonId?: string; // target exam lesson
}

export interface CareerRoadmap {
  careerId: string;
  weeks: WeekItem[];
}

export const roadmapsData: CareerRoadmap[] = [
  {
    careerId: 'accountant',
    weeks: [
      { weekNum: 1, title: 'Excel Basics', description: 'Understanding grids navigation, cell references, and basic data entries.', lessonIds: ['m1_l1', 'm1_l2'], practiceTaskId: 'pt_1_beg_prac' },
      { weekNum: 2, title: 'Cell Formatting', description: 'Configuring currency values, bold headers, and border guidelines.', lessonIds: ['m2_l1', 'm2_l2'], practiceTaskId: 'pt_2_beg_prac' },
      { weekNum: 3, title: 'Core Calculations', description: 'Applying SUM, AVERAGE, and basic IF statements.', lessonIds: ['m3_l1', 'm3_l2', 'm4_l1'], practiceTaskId: 'pt_3_beg_prac' },
      { weekNum: 4, title: 'Salary & Invoices', description: 'Designing payroll sheets, gross pay, deductions, and tax values.', lessonIds: ['m15_l1', 'm15_l2'], practiceTaskId: 'pt_15_beg_prac' },
      { weekNum: 5, title: 'VLOOKUP Searches', description: 'Connecting accounts logs and invoice indices using lookup arrays.', lessonIds: ['m7_l1'], practiceTaskId: 'pt_7_beg_prac' },
      { weekNum: 6, title: 'Pivot Tables Analysis', description: 'Summarizing hundreds of ledger transactions with pivot cards.', lessonIds: ['m13_l1'], practiceTaskId: 'pt_13_beg_prac' },
      { weekNum: 7, title: 'MIS Reports Reporting', description: 'Generating annual budgets comparisons and actual variance logs.', lessonIds: ['m14_l2'], practiceTaskId: 'pt_14_beg_prac' },
      { weekNum: 8, title: 'Final Accountant Exam', description: 'Solve standard practical exam case studies for accounting verification.', lessonIds: ['m16_l1', 'm16_l2'], examLessonId: 'm16_l2' }
    ]
  },
  {
    careerId: 'mis-executive',
    weeks: [
      { weekNum: 1, title: 'Excel Grid Basics', description: 'Cells selection, shortcut navigations, and rows configurations.', lessonIds: ['m1_l1', 'm1_l2'], practiceTaskId: 'pt_1_beg_prac' },
      { weekNum: 2, title: 'Visual Formatting', description: 'Formatting headers, borders styling, alignments, and decimals.', lessonIds: ['m2_l1', 'm2_l2'], practiceTaskId: 'pt_2_beg_prac' },
      { weekNum: 3, title: 'Conditional Totals', description: 'Writing SUMIF, COUNTIF, and average qualifiers.', lessonIds: ['m8_l1', 'm8_l2'], practiceTaskId: 'pt_8_beg_prac' },
      { weekNum: 4, title: 'VLOOKUP References', description: 'Mapping sales records and customer indices.', lessonIds: ['m7_l1'], practiceTaskId: 'pt_7_beg_prac' },
      { weekNum: 5, title: 'Modern XLOOKUP', description: 'Using XLOOKUP for bidirectional indexing and fallback bounds.', lessonIds: ['m7_l2'], practiceTaskId: 'pt_7_int_prac' },
      { weekNum: 6, title: 'Pivot Layouts', description: 'Aggregating large datasets, grouping items, and filters.', lessonIds: ['m13_l1'], practiceTaskId: 'pt_13_beg_prac' },
      { weekNum: 7, title: 'Executive Dashboard', description: 'Combining KPI cards, trend graphs, and slicer segments.', lessonIds: ['m14_l2'], practiceTaskId: 'pt_14_beg_prac' },
      { weekNum: 8, title: 'MIS Project & Exam', description: 'Solve timed reporting test cases to obtain MIS Master Certificate.', lessonIds: ['m16_l1', 'm16_l2'], examLessonId: 'm16_l2' }
    ]
  },
  // Default/Fallback roadmaps for all other careers
  {
    careerId: 'data-entry',
    weeks: [
      { weekNum: 1, title: 'Excel Basics', description: 'Cell values input and simple grids shortcuts.', lessonIds: ['m1_l1', 'm1_l2'], practiceTaskId: 'pt_1_beg_prac' },
      { weekNum: 2, title: 'List Cleanups', description: 'Text capitalization, sorting, and filter checks.', lessonIds: ['m5_l1', 'm5_l2'], practiceTaskId: 'pt_5_beg_prac' },
      { weekNum: 3, title: 'Data Formatting', description: 'Bold headers, currency decimals, and layout alignments.', lessonIds: ['m2_l1', 'm2_l2'], practiceTaskId: 'pt_2_beg_prac' },
      { weekNum: 4, title: 'Basics Formulas', description: 'Writing simple SUM and AVERAGE totals.', lessonIds: ['m3_l1', 'm3_l2'], practiceTaskId: 'pt_3_beg_prac' },
      { weekNum: 5, title: 'Lookup Basics', description: 'Setting up simple lookup tables.', lessonIds: ['m7_l1'], practiceTaskId: 'pt_7_beg_prac' },
      { weekNum: 6, title: 'Data Validation', description: 'Restricting user inputs to lists or ranges.', lessonIds: ['m11_l1'], practiceTaskId: 'pt_11_beg_prac' },
      { weekNum: 7, title: 'Sorting & Filtering', description: 'Organizing datasets based on values constraints.', lessonIds: ['m9_l1'], practiceTaskId: 'pt_9_beg_prac' },
      { weekNum: 8, title: 'Data Entry Exam', description: 'A speed test covering fast data entry, cleanups, and validation.', lessonIds: ['m16_l1'], examLessonId: 'm16_l1' }
    ]
  }
];

// Fallback generator for remaining careers (to guarantee 8 weeks exist for all 9 careers)
export const getRoadmapForCareer = (careerId: string): CareerRoadmap => {
  const existing = roadmapsData.find(r => r.careerId === careerId);
  if (existing) return existing;

  // Generate generic 8-week path for fallback
  return {
    careerId,
    weeks: [
      { weekNum: 1, title: 'Excel Basics', description: 'Grid layouts, rows and columns.', lessonIds: ['m1_l1', 'm1_l2'], practiceTaskId: 'pt_1_beg_prac' },
      { weekNum: 2, title: 'Formatting Basics', description: 'Bold headings, alignments, and widths.', lessonIds: ['m2_l1', 'm2_l2'], practiceTaskId: 'pt_2_beg_prac' },
      { weekNum: 3, title: 'Basic Formulas', description: 'Arithmetic addition, averages, and counts.', lessonIds: ['m3_l1', 'm3_l2'], practiceTaskId: 'pt_3_beg_prac' },
      { weekNum: 4, title: 'Logical Formulas', description: 'Setting conditions via logical statements.', lessonIds: ['m4_l1', 'm4_l2'], practiceTaskId: 'pt_4_beg_prac' },
      { weekNum: 5, title: 'Text & Strings', description: 'Slicing text values, VLOOKUP mapping.', lessonIds: ['m5_l1', 'm7_l1'], practiceTaskId: 'pt_7_beg_prac' },
      { weekNum: 6, title: 'Pivot Tables', description: 'Transaction aggregates summaries.', lessonIds: ['m13_l1'], practiceTaskId: 'pt_13_beg_prac' },
      { weekNum: 7, title: 'MIS Dashboards', description: 'Key performance indicators summaries.', lessonIds: ['m14_l2'], practiceTaskId: 'pt_14_beg_prac' },
      { weekNum: 8, title: 'Career Practical Exam', description: 'Comprehensive timed spreadsheet assessment.', lessonIds: ['m16_l1', 'm16_l2'], examLessonId: 'm16_l2' }
    ]
  };
};
