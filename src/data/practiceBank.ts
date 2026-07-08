'use client';

export interface PracticeTask {
  id: string;
  categoryId: number; // 1 to 16
  categoryName: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'Practice Task' | 'Real Job Task' | 'Timed Practice' | 'Mock Question';
  title: string;
  estimatedTime: string;
  xpReward: number;
  description: string;
  sampleTable: {
    [cell: string]: {
      value: string | number;
      style?: {
        bold?: boolean;
        italic?: boolean;
        align?: 'left' | 'center' | 'right';
        backgroundColor?: string;
      };
    };
  };
  expectedOutput: string;
  targetCell: string;
  hint: string;
  solution: string;
  nextTaskId: string;
}

export const categoriesList = [
  'Excel Basics',
  'Formatting',
  'Basic Formulas',
  'Logical Formulas',
  'Text Functions',
  'Date & Time',
  'Lookup Functions',
  'Math & Statistical',
  'Data Handling',
  'Conditional Formatting',
  'Data Validation',
  'Charts',
  'Pivot Tables',
  'Dashboard & MIS',
  'Job Ready Tasks',
  'Interview Questions'
];

const levelsList: ('Beginner' | 'Intermediate' | 'Advanced')[] = ['Beginner', 'Intermediate', 'Advanced'];
const typesList: ('Practice Task' | 'Real Job Task' | 'Timed Practice' | 'Mock Question')[] = [
  'Practice Task',
  'Real Job Task',
  'Timed Practice',
  'Mock Question'
];

// Helper to seed grid values for different categories
const getGridSetupForCategory = (catId: number, level: string): any => {
  switch (catId) {
    case 1: // Basics
      return {
        'A1': { value: 'Product ID', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Name', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 101 }, 'B2': { value: 'Keyboard' },
        'A3': { value: 102 }, 'B3': { value: 'Mouse' },
        'A4': { value: '' } // Enter next ID
      };
    case 2: // Formatting
      return {
        'A1': { value: 'Report Header', style: { bold: false } },
        'A2': { value: 'Sales Revenue' }, 'B2': { value: 50000 },
        'A3': { value: 'Tax rate' }, 'B3': { value: 0.18 }
      };
    case 3: // Basic Formulas
      return {
        'A1': { value: 'Product', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Sales', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 'Apples' }, 'B2': { value: 120 },
        'A3': { value: 'Oranges' }, 'B3': { value: 150 },
        'A4': { value: 'Bananas' }, 'B4': { value: 80 },
        'A5': { value: 'Total' }, 'B5': { value: '' }
      };
    case 4: // Logical Formulas
      return {
        'A1': { value: 'Student', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Score', style: { bold: true, backgroundColor: '#16a34a' } },
        'C1': { value: 'Status', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 'Suyash' }, 'B2': { value: 85 }, 'C2': { value: '' },
        'A3': { value: 'Neha' }, 'B3': { value: 45 }, 'C3': { value: '' }
      };
    case 5: // Text Functions
      return {
        'A1': { value: 'First Name', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Last Name', style: { bold: true, backgroundColor: '#16a34a' } },
        'C1': { value: 'Full Name', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 'Suyash' }, 'B2': { value: 'Patil' }, 'C2': { value: '' },
        'A3': { value: 'Amit' }, 'B3': { value: 'Sharma' }, 'C3': { value: '' }
      };
    case 6: // Date & Time
      return {
        'A1': { value: 'Start Date', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'End Date', style: { bold: true, backgroundColor: '#16a34a' } },
        'C1': { value: 'Work Days', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: '2026-07-01' }, 'B2': { value: '2026-07-10' }, 'C2': { value: '' }
      };
    case 7: // Lookup Functions
      return {
        'A1': { value: 'Item', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Price', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 'Laptop' }, 'B2': { value: 45000 },
        'A3': { value: 'Mouse' }, 'B3': { value: 500 },
        'D1': { value: 'Search Key' }, 'E1': { value: 'Mouse' },
        'D2': { value: 'Found Price' }, 'E2': { value: '' }
      };
    case 8: // Math & Statistical
      return {
        'A1': { value: 'Item', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Category', style: { bold: true, backgroundColor: '#16a34a' } },
        'C1': { value: 'Cost', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 'Laptop' }, 'B2': { value: 'Tech' }, 'C2': { value: 45000 },
        'A3': { value: 'Mouse' }, 'B3': { value: 'Acc' }, 'C3': { value: 500 },
        'A4': { value: 'Keyboard' }, 'B4': { value: 'Acc' }, 'C4': { value: 800 },
        'E1': { value: 'Acc Cost' }, 'F1': { value: '' }
      };
    default:
      return {
        'A1': { value: 'Metric', style: { bold: true, backgroundColor: '#16a34a' } },
        'B1': { value: 'Value', style: { bold: true, backgroundColor: '#16a34a' } },
        'A2': { value: 'Gross' }, 'B2': { value: 1000 },
        'A3': { value: 'Tax' }, 'B3': { value: 180 },
        'A4': { value: 'Net Result' }, 'B4': { value: '' }
      };
  }
};

const getTargetCellForCategory = (catId: number): string => {
  switch (catId) {
    case 1: return 'A4';
    case 2: return 'A1';
    case 3: return 'B5';
    case 4: return 'C2';
    case 5: return 'C2';
    case 6: return 'C2';
    case 7: return 'E2';
    case 8: return 'F1';
    default: return 'B4';
  }
};

const getExpectedAnswerForCategory = (catId: number, level: string): string => {
  switch (catId) {
    case 1: return '103';
    case 2: return '=UPPER("Report Header")';
    case 3: return '=SUM(B2:B4)';
    case 4: return '=IF(B2>=50,"Pass","Fail")';
    case 5: return '=CONCAT(A2," ",B2)';
    case 6: return '=NETWORKDAYS(A2,B2)';
    case 7: return '=VLOOKUP(E1,A2:B3,2,FALSE)';
    case 8: return '=SUMIF(B2:B4,"Acc",C2:C4)';
    default: return '=B2-B3';
  }
};

const getTaskDescriptionForCategory = (catId: number, name: string, level: string, type: string): string => {
  return `In this ${level.toLowerCase()} ${type.toLowerCase()} for ${name}, you will work on loading spreadsheet data and resolving calculations. Refer to the active target cell and execute the corresponding formula.`;
};

// Generate 192 Tasks
export const generatePracticeBank = (): PracticeTask[] => {
  const bank: PracticeTask[] = [];
  let index = 1;

  for (let catIndex = 0; catIndex < categoriesList.length; catIndex++) {
    const catName = categoriesList[catIndex];
    const catId = catIndex + 1;

    for (const level of levelsList) {
      for (const type of typesList) {
        const id = `pt_${catId}_${level.toLowerCase().substring(0, 3)}_${type.toLowerCase().split(' ')[0]}`;
        const targetCell = getTargetCellForCategory(catId);
        const expectedOutput = getExpectedAnswerForCategory(catId, level);
        
        // Calculate dynamic reward XP
        const xpReward = level === 'Beginner' ? 80 : (level === 'Intermediate' ? 120 : 200);
        const estTime = level === 'Beginner' ? '10m' : (level === 'Intermediate' ? '15m' : '25m');

        const title = `${catName} - ${level} ${type}`;
        const description = getTaskDescriptionForCategory(catId, catName, level, type) + 
                            ` Enter the correct formula in cell ${targetCell} to match expected outcome "${expectedOutput}".`;
        
        const sampleTable = getGridSetupForCategory(catId, level);
        const hint = `Try evaluating your spreadsheet starting in cell ${targetCell} using "${expectedOutput}". Check variables placement.`;
        const solution = `Execute "${expectedOutput}" in active cell ${targetCell}. This calculates the criteria values accurately matching the guidelines.`;
        
        bank.push({
          id,
          categoryId: catId,
          categoryName: catName,
          level,
          type,
          title,
          estimatedTime: estTime,
          xpReward,
          description,
          sampleTable,
          expectedOutput,
          targetCell,
          hint,
          solution,
          nextTaskId: '' // Handled in post-processing mapping below
        });
      }
    }
  }

  // Populate nextTaskId references
  for (let i = 0; i < bank.length; i++) {
    if (i < bank.length - 1) {
      bank[i].nextTaskId = bank[i + 1].id;
    } else {
      bank[i].nextTaskId = bank[0].id; // Loop back
    }
  }

  return bank;
};

export const practiceBankData = generatePracticeBank();
