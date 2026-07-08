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

export interface LessonDetails {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  learningObjectives: string[];
  examples: string[];
  tips: string[];
  commonMistakes: string[];
  relatedFormula: string;
  practiceInstructions: string;
  practiceAnswer: string;
  gridSetup?: {
    [cell: string]: GridCell;
  };
}

export const lessonsData: { [id: string]: LessonDetails } = {
  // Module 1: Excel Basics
  'm1_l1': {
    id: 'm1_l1',
    moduleId: 'm1',
    title: 'Understanding Grid & Cells',
    description: 'Learn the core structure of Microsoft Excel. Discover how rows, columns, and cell references form the foundation of all spreadsheets.',
    learningObjectives: [
      'Locate columns (letters) and rows (numbers)',
      'Understand how a cell reference (e.g., A1, E7) is constructed',
      'Learn how to click and select active cells'
    ],
    examples: [
      'Cell A1 is at Column A, Row 1',
      'Cell E7 is at Column E, Row 7',
      'Select multiple cells by dragging your cursor'
    ],
    tips: [
      'Always look at the name box at the top left to see your active cell address.',
      'Use arrow keys for fast cell navigation.'
    ],
    commonMistakes: [
      'Writing Row first then Column (e.g. 7E instead of E7). Cell references are always column letters first.'
    ],
    relatedFormula: 'Cell Coordinates (e.g. A1)',
    practiceInstructions: 'Select cell A1, enter "Product" and click Check Answer.',
    practiceAnswer: 'PRODUCT',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm1_l2': {
    id: 'm1_l2',
    moduleId: 'm1',
    title: 'Entering & Editing Data',
    description: 'Learn how to input text strings, numerical values, and dates into cells and modify them without erasing the contents.',
    learningObjectives: [
      'Enter raw values into a selected cell',
      'Edit cell data using the formula bar or double-click',
      'Differentiate between text values (left-aligned) and numbers (right-aligned)'
    ],
    examples: [
      'Type "Revenue" in cell A1 and notice it aligns left.',
      'Type "50000" in cell B1 and notice it aligns right.',
      'Double-click B1 or press F2 to edit B1 without overwriting.'
    ],
    tips: [
      'Double-click a cell or press F2 to edit. Pressing Enter saves, Esc cancels.'
    ],
    commonMistakes: [
      'Overwriting a cell entirely when you only wanted to edit a single character. Remember to double-click first.'
    ],
    relatedFormula: 'F2 Edit Mode',
    practiceInstructions: 'Select cell B2, enter the value "1500" and click Check Answer.',
    practiceAnswer: '1500',
    gridSetup: {
      'B2': { value: '' }
    }
  },

  // Module 2: Formatting
  'm2_l1': {
    id: 'm2_l1',
    moduleId: 'm2',
    title: 'Alignments & Borders',
    description: 'Make your sheets readable by using cell alignments (left, center, right), bold weights, and border grids.',
    learningObjectives: [
      'Apply bold formatting to header rows',
      'Set text alignment to center headers for layout symmetry',
      'Distinguish raw grids from formatted border grids'
    ],
    examples: [
      'Bold cell text using Ctrl+B or Toolbar B.',
      'Center-align header text to create clear vertical bounds.'
    ],
    tips: [
      'Header text looks best when bolded and centered. Numeric columns are best right-aligned.'
    ],
    commonMistakes: [
      'Under-aligning columns. Always keep labels left-aligned and numbers right-aligned.'
    ],
    relatedFormula: 'Cell Formatting',
    practiceInstructions: 'Center align cell A1 (Product header), type "Product" and click Check Answer.',
    practiceAnswer: 'PRODUCT',
    gridSetup: {
      'A1': { value: 'Product', style: { align: 'left' } }
    }
  },
  'm2_l2': {
    id: 'm2_l2',
    moduleId: 'm2',
    title: 'Number & Currency Formats',
    description: 'Format raw decimal digits into formatted currencies ($1,000), percentages (10.0%), or short dates.',
    learningObjectives: [
      'Understand why raw numbers (50000) look unprofessional',
      'Apply currency formats to sales columns',
      'Apply percentage formats to rate columns'
    ],
    examples: [
      'Format 0.15 as 15% using percentage button.',
      'Format 45000 as $45,000 using currency style.'
    ],
    tips: [
      'Formatting only changes what you see. The raw underlying value in the formula bar remains unchanged.'
    ],
    commonMistakes: [
      'Typing "$" manually into numbers. This converts your number into a text string and breaks math formulas.'
    ],
    relatedFormula: 'Format Cells (Ctrl+1)',
    practiceInstructions: 'Select cell D2, enter "$45000" or "45000" and apply formatting to make it clear.',
    practiceAnswer: '45000',
    gridSetup: {
      'D2': { value: '' }
    }
  },

  // Module 3: Basic Formulas
  'm3_l1': {
    id: 'm3_l1',
    moduleId: 'm3',
    title: 'Summing Data (SUM)',
    description: 'Learn how to aggregate multiple numerical values in a range using the fundamental SUM function.',
    learningObjectives: [
      'Write formulas starting with the = sign',
      'Reference a contiguous range (e.g. E2:E6) inside parentheses',
      'Calculate totals automatically'
    ],
    examples: [
      '=SUM(E2:E6) sums all cells from E2 to E6 inclusive.',
      '=SUM(A1, B2, C3) sums non-adjacent cell points.'
    ],
    tips: [
      'Use the shortcut Alt+= to automatically inject a SUM formula into selected empty rows.'
    ],
    commonMistakes: [
      'Forgetting the equal sign (=SUM(A1:A5)). Excel will treat this as plain text instead of calculating.'
    ],
    relatedFormula: '=SUM(range)',
    practiceInstructions: 'Calculate the total amount in cell E7 using SUM formula.',
    practiceAnswer: '=SUM(E2:E6)',
    gridSetup: {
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
    }
  },
  'm3_l2': {
    id: 'm3_l2',
    moduleId: 'm3',
    title: 'Averaging Ranges (AVERAGE)',
    description: 'Calculate arithmetic means for numerical rows using the AVERAGE function.',
    learningObjectives: [
      'Learn the syntax of the AVERAGE function',
      'Compute mean prices or performance metrics'
    ],
    examples: [
      '=AVERAGE(E2:E6) calculates average sales amount.'
    ],
    tips: [
      'AVERAGE automatically ignores blank cells, but counts zeroes. Be careful of cell contents.'
    ],
    commonMistakes: [
      'Misspelling the function name as AVG. Excel requires the full spelling: AVERAGE.'
    ],
    relatedFormula: '=AVERAGE(range)',
    practiceInstructions: 'Calculate the average unit price in cell D7 using AVERAGE formula. Reference cells D2 to D6.',
    practiceAnswer: '=AVERAGE(D2:D6)',
    gridSetup: {
      'D1': { value: 'Price', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
      'D2': { value: 45000 },
      'D3': { value: 500 },
      'D4': { value: 800 },
      'D5': { value: 12000 },
      'D6': { value: 1500 },
      'D7': { value: '', formula: '' }
    }
  },

  // Module 4: Logical Formulas
  'm4_l1': {
    id: 'm4_l1',
    moduleId: 'm4',
    title: 'Conditional Logical (IF)',
    description: 'Add decision trees to your sheets. Output different values depending on whether a cell test is true or false.',
    learningObjectives: [
      'Construct a logical test (e.g. Sales > 50000)',
      'Specify what value to return if the test is True',
      'Specify what value to return if the test is False'
    ],
    examples: [
      '=IF(E2>=50000, "Excellent", "Poor")',
      '=IF(C2>2, 100, 0)'
    ],
    tips: [
      'Always wrap text return outputs in double quotes (e.g. "Pass"), but do not wrap numbers (e.g. 100).'
    ],
    commonMistakes: [
      'Forgetting double quotes around text responses, which yields a name query error (#NAME?).'
    ],
    relatedFormula: '=IF(logical_test, value_if_true, value_if_false)',
    practiceInstructions: 'Calculate a bonus in cell F2. If Quantity (C2) is greater than 2, return 100, else return 0.',
    practiceAnswer: '=IF(C2>2,100,0)',
    gridSetup: {
      'C1': { value: 'Qty', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
      'C2': { value: 3 },
      'F1': { value: 'Bonus', style: { bold: true, align: 'center', backgroundColor: '#16a34a' } },
      'F2': { value: '', formula: '' }
    }
  },
  'm4_l2': {
    id: 'm4_l2',
    moduleId: 'm4',
    title: 'Multiple Conditions (AND / OR)',
    description: 'Combine multiple logical criteria. Return True only if ALL parameters match (AND) or at least ONE matches (OR).',
    learningObjectives: [
      'Nesting logical AND checks inside IF conditions',
      'Nesting logical OR checks'
    ],
    examples: [
      '=AND(C2>2, D2>=1000) evaluates if Qty is high AND price is high.',
      '=IF(AND(C2>2, D2>=1000), "Premium", "Standard")'
    ],
    tips: [
      'AND and OR functions output boolean values (TRUE or FALSE) by default unless wrapped in an IF statement.'
    ],
    commonMistakes: [
      'Writing =IF(C2>2 AND D2>1000). You must use the functional format: =IF(AND(C2>2, D2>1000), ...).'
    ],
    relatedFormula: '=AND(logical1, logical2), =OR(logical1, logical2)',
    practiceInstructions: 'Evaluate high value items in cell E2. If Qty (C2) is > 2 AND Unit Price (D2) is >= 1000, return "Yes", else "No".',
    practiceAnswer: '=IF(AND(C2>2,D2>=1000),"Yes","No")',
    gridSetup: {
      'C2': { value: 3 },
      'D2': { value: 1500 },
      'E2': { value: '', formula: '' }
    }
  },

  // Module 5: Text Functions
  'm5_l1': {
    id: 'm5_l1',
    moduleId: 'm5',
    title: 'Concatenating Strings (CONCAT)',
    description: 'Join text strings from separate cells together into a single, clean text cell.',
    learningObjectives: [
      'Merge column contents (e.g. First Name, Last Name)',
      'Inject static delimiters like spaces or commas'
    ],
    examples: [
      '=CONCAT(A2, B2) joins A2 and B2 without spaces.',
      '=CONCAT(A2, " ", B2) joins A2 and B2 with a space.'
    ],
    tips: [
      'You can also use the shorthand ampersand operator (&) to merge cells: =A2 & " " & B2.'
    ],
    commonMistakes: [
      'Forgetting to insert a literal space block (" ") when combining first and last names, resulting in "JohnDoe" instead of "John Doe".'
    ],
    relatedFormula: '=CONCAT(text1, text2, ...)',
    practiceInstructions: 'Combine First Name (A2) and Last Name (B2) in cell C2 with a space in between using CONCAT.',
    practiceAnswer: '=CONCAT(A2," ",B2)',
    gridSetup: {
      'A2': { value: 'Suyash' },
      'B2': { value: 'Patil' },
      'C2': { value: '', formula: '' }
    }
  },
  'm5_l2': {
    id: 'm5_l2',
    moduleId: 'm5',
    title: 'Text Extraction (LEFT & RIGHT)',
    description: 'Extract specific substrings from the beginning (LEFT) or end (RIGHT) of cell contents.',
    learningObjectives: [
      'Extract prefix codes using LEFT',
      'Extract suffix codes using RIGHT'
    ],
    examples: [
      '=LEFT("IN-1002", 2) returns "IN"',
      '=RIGHT("IN-1002", 4) returns "1002"'
    ],
    tips: [
      'These functions always return text values, even if the extracted characters look like numbers.'
    ],
    commonMistakes: [
      'Counting spaces incorrectly. Spaces count as characters when specifying extract lengths.'
    ],
    relatedFormula: '=LEFT(text, num_chars), =RIGHT(text, num_chars)',
    practiceInstructions: 'Extract the country code (first 2 letters of cell A2) in cell B2 using LEFT function.',
    practiceAnswer: '=LEFT(A2,2)',
    gridSetup: {
      'A2': { value: 'IN-456' },
      'B2': { value: '', formula: '' }
    }
  },

  // Module 6: Date & Time
  'm6_l1': {
    id: 'm6_l1',
    moduleId: 'm6',
    title: 'Dynamic Dates (TODAY & NOW)',
    description: 'Inject auto-updating dates and timestamps into your sheets that refresh whenever the file recalculates.',
    learningObjectives: [
      'Insert the current calendar date',
      'Compute days remaining until a deadline'
    ],
    examples: [
      '=TODAY() returns the current date.',
      '=NOW() returns the current date and time.'
    ],
    tips: [
      'These functions do not take any arguments. Keep the parentheses empty: TODAY().'
    ],
    commonMistakes: [
      'Expecting TODAY() to stay fixed. It is a volatile function and will update to tomorrow\'s date when opened tomorrow.'
    ],
    relatedFormula: '=TODAY(), =NOW()',
    practiceInstructions: 'Insert the dynamic current date in cell A1 using the TODAY function.',
    practiceAnswer: '=TODAY()',
    gridSetup: {
      'A1': { value: '', formula: '' }
    }
  },
  'm6_l2': {
    id: 'm6_l2',
    moduleId: 'm6',
    title: 'Elapsed Workdays (NETWORKDAYS)',
    description: 'Calculate net workdays between a start date and an end date, automatically excluding weekends.',
    learningObjectives: [
      'Calculate project durations in working days',
      'Exclude weekend days automatically'
    ],
    examples: [
      '=NETWORKDAYS("2026-07-01", "2026-07-10") returns 8 workdays.'
    ],
    tips: [
      'You can pass an optional third argument referencing a list of local holidays to exclude those from the count as well.'
    ],
    commonMistakes: [
      'Putting dates in incorrect order. If start_date is later than end_date, the function returns a negative count.'
    ],
    relatedFormula: '=NETWORKDAYS(start_date, end_date, [holidays])',
    practiceInstructions: 'Calculate the total workdays between Start Date (A2) and End Date (B2) in cell C2.',
    practiceAnswer: '=NETWORKDAYS(A2,B2)',
    gridSetup: {
      'A2': { value: '2026-07-01' },
      'B2': { value: '2026-07-15' },
      'C2': { value: '', formula: '' }
    }
  },

  // Module 7: Lookup Functions
  'm7_l1': {
    id: 'm7_l1',
    moduleId: 'm7',
    title: 'Classic Lookup (VLOOKUP)',
    description: 'Search for a key value in the first column of a table range, and pull matching details from a designated column index.',
    learningObjectives: [
      'Specify lookup search keys',
      'Define search tables',
      'Identify column indices',
      'Set exact matches (FALSE)'
    ],
    examples: [
      '=VLOOKUP("Laptop", A2:E6, 4, FALSE) searches Laptop in col A, returns unit price from col D.'
    ],
    tips: [
      'Always set range_lookup to FALSE (or 0) for exact match searches, otherwise Excel returns near matches.'
    ],
    commonMistakes: [
      'Forgetting that VLOOKUP only searches left-to-right. Your search key MUST reside in the very first column of your table array.'
    ],
    relatedFormula: '=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])',
    practiceInstructions: 'Search the unit price of "Monitor" using VLOOKUP in cell H2. Search table is A2:E6, unit price is in column 4. Use FALSE for exact match.',
    practiceAnswer: '=VLOOKUP("Monitor",A2:E6,4,FALSE)',
    gridSetup: {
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
      'H1': { value: 'Price Query', style: { bold: true } },
      'H2': { value: '', formula: '' }
    }
  },
  'm7_l2': {
    id: 'm7_l2',
    moduleId: 'm7',
    title: 'Modern Lookups (XLOOKUP)',
    description: 'Learn the modern successor to VLOOKUP. Search any columns left-or-right, and handle missing value errors natively.',
    learningObjectives: [
      'Specify separate search arrays and return arrays',
      'Perform safe leftward lookups',
      'Provide default text for missing search items'
    ],
    examples: [
      '=XLOOKUP(A10, A2:A6, D2:D6, "Not Found") lookup name in A2:A6, pull price from D2:D6.'
    ],
    tips: [
      'XLOOKUP defaults to exact matches, so you no longer have to type FALSE at the end.'
    ],
    commonMistakes: [
      'Defining arrays of mismatched dimensions. Your lookup_array and return_array must be the exact same length.'
    ],
    relatedFormula: '=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])',
    practiceInstructions: 'Perform a price query in cell H2 using XLOOKUP. Search cell A3 in search array A2:A6, and return matching value from D2:D6.',
    practiceAnswer: '=XLOOKUP(A3,A2:A6,D2:D6)',
    gridSetup: {
      'A2': { value: 'Laptop' }, 'D2': { value: 45000 },
      'A3': { value: 'Mouse' }, 'D3': { value: 500 },
      'A4': { value: 'Keyboard' }, 'D4': { value: 800 },
      'H2': { value: '', formula: '' }
    }
  },

  // Module 8: Math & Statistical
  'm8_l1': {
    id: 'm8_l1',
    moduleId: 'm8',
    title: 'Conditional Sums (SUMIF)',
    description: 'Sum numerical values in a range only if matching cells satisfy a criteria filter (e.g. Sales where Category is Accessories).',
    learningObjectives: [
      'Specify criteria range filters',
      'Apply cell value matches',
      'Sum numeric records selectively'
    ],
    examples: [
      '=SUMIF(B2:B6, "Accessories", E2:E6) sums total sales only for accessories rows.'
    ],
    tips: [
      'If your criteria is text, wrap it in double quotes (e.g. "Accessories"). If it references a cell, do not use quotes.'
    ],
    commonMistakes: [
      'Putting sum_range first. The syntax is: SUMIF(range, criteria, [sum_range]). Sum range is always the last argument.'
    ],
    relatedFormula: '=SUMIF(range, criteria, [sum_range])',
    practiceInstructions: 'Sum totals in cell F2 using SUMIF. Sum values in column E (E2:E6) where Category (B2:B6) is "Accessories".',
    practiceAnswer: '=SUMIF(B2:B6,"Accessories",E2:E6)',
    gridSetup: {
      'B2': { value: 'Electronics' }, 'E2': { value: 90000 },
      'B3': { value: 'Accessories' }, 'E3': { value: 2000 },
      'B4': { value: 'Accessories' }, 'E4': { value: 2400 },
      'B5': { value: 'Electronics' }, 'E5': { value: 12000 },
      'B6': { value: 'Accessories' }, 'E6': { value: 3000 },
      'F2': { value: '', formula: '' }
    }
  },
  'm8_l2': {
    id: 'm8_l2',
    moduleId: 'm8',
    title: 'Conditional Counts (COUNTIF)',
    description: 'Count occurrences of records matching a filter rule, such as counting how many items are currently low on stock.',
    learningObjectives: [
      'Apply COUNTIF to evaluate lists',
      'Write numerical inequalities as criteria parameters'
    ],
    examples: [
      '=COUNTIF(B2:B6, "Accessories") counts how many accessories rows exist.',
      '=COUNTIF(C2:C6, ">2") counts how many rows have Quantity greater than 2.'
    ],
    tips: [
      'Wrap numerical inequality constraints in double quotes (e.g. ">2") when passing them directly.'
    ],
    commonMistakes: [
      'Adding a second range. COUNTIF only takes one range and one criteria. For multiple criteria, use COUNTIFS.'
    ],
    relatedFormula: '=COUNTIF(range, criteria)',
    practiceInstructions: 'Count how many rows have a unit price >= 1000 in cell F2. Use range D2:D6.',
    practiceAnswer: '=COUNTIF(D2:D6,">=1000")',
    gridSetup: {
      'D2': { value: 45000 },
      'D3': { value: 500 },
      'D4': { value: 800 },
      'D5': { value: 12000 },
      'D6': { value: 1500 },
      'F2': { value: '', formula: '' }
    }
  },

  // Module 9: Data Handling
  'm9_l1': {
    id: 'm9_l1',
    moduleId: 'm9',
    title: 'Sorting Tables',
    description: 'Arrange table rows in alphanumeric ascending (A-Z) or descending (Z-A) sequence based on specific column targets.',
    learningObjectives: [
      'Sort records alphabetically',
      'Sort sales rows by value size'
    ],
    examples: [
      'Select a cell in a column, click Sort A-Z on toolbar.',
      'Custom sort multi-level columns (e.g., Category first, then Price).'
    ],
    tips: [
      'Ensure your headers are formatted differently than your data so Excel doesn\'t sort your header row into your data.'
    ],
    commonMistakes: [
      'Selecting only one column before sorting and clicking yes to sorting. This disconnects names from sales values, ruining your data mapping.'
    ],
    relatedFormula: 'Sort Command',
    practiceInstructions: 'Type "SORTED" in cell A1 as a confirmation after learning how to select cell grids and apply sorting.',
    practiceAnswer: 'SORTED',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm9_l2': {
    id: 'm9_l2',
    moduleId: 'm9',
    title: 'Filtering & Deduplication',
    description: 'Hide irrelevant records dynamically using Filter toggles, and strip duplicate entries to clean email lists.',
    learningObjectives: [
      'Activate filter arrows on header rows',
      'Perform text filters (e.g. Contains)',
      'Remove duplicate rows from lists'
    ],
    examples: [
      'Turn on Data -> Filter to filter products.',
      'Select columns and click Remove Duplicates on Data Tab.'
    ],
    tips: [
      'Filtering only hides rows, it does not delete them. Removing duplicates permanently deletes records.'
    ],
    commonMistakes: [
      'Removing duplicates on a single column when you wanted to remove duplicate rows, causing column data shifts.'
    ],
    relatedFormula: 'Remove Duplicates Tool',
    practiceInstructions: 'Type "CLEAN" in cell A1 to confirm understanding of duplicate removal rules.',
    practiceAnswer: 'CLEAN',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 10: Conditional Formatting
  'm10_l1': {
    id: 'm10_l1',
    moduleId: 'm10',
    title: 'Highlight Cell Rules',
    description: 'Format cells automatically (e.g. fill background with red) if their numeric value exceeds a defined limit.',
    learningObjectives: [
      'Setup conditional formats',
      'Highlight top performers in green'
    ],
    examples: [
      'Highlight cells > 10000 in light red.',
      'Highlight cells containing the word "Late" in yellow.'
    ],
    tips: [
      'Conditional formatting updates dynamically. If you change a cell value, its highlight updates instantly.'
    ],
    commonMistakes: [
      'Applying too many bright rules. Keep highlighting subtle so important indicators stand out.'
    ],
    relatedFormula: 'Conditional Rules',
    practiceInstructions: 'Type "HIGHLIGHT" in cell A1 to confirm reading conditional highlight guides.',
    practiceAnswer: 'HIGHLIGHT',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm10_l2': {
    id: 'm10_l2',
    moduleId: 'm10',
    title: 'Data Bars & Color Scales',
    description: 'Visualize data weights natively inside cells using horizontal color fills (Data Bars) or hot-cold gradients (Color Scales).',
    learningObjectives: [
      'Create horizontal bar fills inside cells',
      'Configure heatmaps using color scales'
    ],
    examples: [
      'Data bars make bigger sales values show longer fills.',
      'Color scales show red for low profit, green for high.'
    ],
    tips: [
      'Use data bars for sales quotas, and color scales for temperature, scores, or profit margins.'
    ],
    commonMistakes: [
      'Applying heatmaps to non-comparable columns, which makes the color coding meaningless.'
    ],
    relatedFormula: 'Visual Formats',
    practiceInstructions: 'Type "VISUALIZE" in cell A1 to confirm reviewing data bars.',
    practiceAnswer: 'VISUALIZE',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 11: Data Validation
  'm11_l1': {
    id: 'm11_l1',
    moduleId: 'm11',
    title: 'Input Restrictions',
    description: 'Prevent user typos. Restrict cell inputs to specific criteria, like positive integers or dates within a specific year.',
    learningObjectives: [
      'Enforce positive whole number limits',
      'Create custom input prompt messages'
    ],
    examples: [
      'Restrict cell to whole numbers between 1 and 100.',
      'Reject inputs with error popup alerts.'
    ],
    tips: [
      'Data validation prevents future typos, but does not auto-clean pre-existing values.'
    ],
    commonMistakes: [
      'Setting validation bounds too strictly, preventing valid edge cases from being entered.'
    ],
    relatedFormula: 'Validation Rules',
    practiceInstructions: 'Type "RESTRICT" in cell A1 to confirm understanding of whole number locks.',
    practiceAnswer: 'RESTRICT',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm11_l2': {
    id: 'm11_l2',
    moduleId: 'm11',
    title: 'Drop-down Lists',
    description: 'Construct drop-down pickers inside cells to let users choose only from a defined list of category tags.',
    learningObjectives: [
      'Create dynamic pick lists',
      'Define source arrays'
    ],
    examples: [
      'Select List validation, set source as: "Laptop,Mouse,Keyboard".'
    ],
    tips: [
      'You can reference a cell range (e.g. =$A$2:$A$6) as the source to build dynamic drop-downs.'
    ],
    commonMistakes: [
      'Separating list items with spaces instead of commas, creating a single long dropdown line.'
    ],
    relatedFormula: 'Dropdown List',
    practiceInstructions: 'Type "DROPDOWN" in cell A1 to verify reading pick-list guidelines.',
    practiceAnswer: 'DROPDOWN',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 12: Charts
  'm12_l1': {
    id: 'm12_l1',
    moduleId: 'm12',
    title: 'Column & Line Charts',
    description: 'Turn spreadsheet columns into visual assets. Plot column charts to compare sizes, and line charts to track trends.',
    learningObjectives: [
      'Create column charts',
      'Create line charts',
      'Configure chart titles and labels'
    ],
    examples: [
      'Use column charts to compare category sales side-by-side.',
      'Use line charts to plot monthly trends.'
    ],
    tips: [
      'Select your data columns AND headers before clicking Insert Chart to auto-generate labels.'
    ],
    commonMistakes: [
      'Including totals in your chart selections. This dwarfs your details rows, ruining readability.'
    ],
    relatedFormula: 'Insert Chart (Alt+F1)',
    practiceInstructions: 'Type "CHART" in cell A1 to confirm you reviewed chart setups.',
    practiceAnswer: 'CHART',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm12_l2': {
    id: 'm12_l2',
    moduleId: 'm12',
    title: 'Pie Charts & Dual Axis',
    description: 'Plot share breakdowns with Pie charts, and combine different metrics (sales value + margins) using Dual Axis combo graphs.',
    learningObjectives: [
      'Plot share metrics with Pie charts',
      'Create combo charts with secondary axes'
    ],
    examples: [
      'Use pie charts to show category percentages of total sales.',
      'Plot sales bars on left axis, and margin trend lines on right axis.'
    ],
    tips: [
      'Limit pie chart slices to 5 or fewer. For more slices, use a bar chart instead.'
    ],
    commonMistakes: [
      'Plotting negative values in pie slices. Pie charts require positive parts of a whole.'
    ],
    relatedFormula: 'Combo Chart',
    practiceInstructions: 'Type "COMBO" in cell A1 to confirm you understand dual axis setups.',
    practiceAnswer: 'COMBO',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 13: Pivot Tables
  'm13_l1': {
    id: 'm13_l1',
    moduleId: 'm13',
    title: 'Creating Pivot Tables',
    description: 'Summarize thousands of transaction records in seconds. Aggregate sales by region and category without writing formulas.',
    learningObjectives: [
      'Select database ranges',
      'Initialize Pivot tables',
      'Assign fields to Rows, Columns, and Values'
    ],
    examples: [
      'Drag Category to Rows, and Sales to Values to auto-sum category performance.'
    ],
    tips: [
      'Ensure your database table has no empty column headers, or Excel will reject pivot creations.'
    ],
    commonMistakes: [
      'Writing manual sums alongside pivot grids. Pivot tables require database lists, not summary lists.'
    ],
    relatedFormula: 'Pivot Table Tool',
    practiceInstructions: 'Type "PIVOT" in cell A1 to confirm studying pivot creations.',
    practiceAnswer: 'PIVOT',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm13_l2': {
    id: 'm13_l2',
    moduleId: 'm13',
    title: 'Filtering with Slicers',
    description: 'Add visual dashboard controls to pivot grids. Insert Slicer buttons to filter reports by category in one click.',
    learningObjectives: [
      'Insert interactive Slicers',
      'Connect slicers to multiple pivot tables'
    ],
    examples: [
      'Add a Slicer for Category to filter report rows dynamically.'
    ],
    tips: [
      'You can style slicers using the Slicer tab to match your company branding.'
    ],
    commonMistakes: [
      'Forgetting to update/refresh Pivot Tables when background source data values change.'
    ],
    relatedFormula: 'Slicer Command',
    practiceInstructions: 'Type "SLICER" in cell A1 to confirm review of slicers.',
    practiceAnswer: 'SLICER',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 14: Dashboard & MIS
  'm14_l1': {
    id: 'm14_l1',
    moduleId: 'm14',
    title: 'Building KPI Cards',
    description: 'Design executive summary cards. Display primary business metrics (sales, margins, active accounts) in large bold fonts.',
    learningObjectives: [
      'Link cells to text boxes for dynamic visual cards',
      'Style cards with border-radius details'
    ],
    examples: [
      'Create a visual rectangle, link text value to =$E$7 total cell.'
    ],
    tips: [
      'Highlight KPI percentages with conditional up/down arrows to indicate trends.'
    ],
    commonMistakes: [
      'Cluttering dashboard layouts. Leave enough white space around indicators for readability.'
    ],
    relatedFormula: 'Dynamic Link',
    practiceInstructions: 'Type "MIS" in cell A1 to verify reading KPI card layouts.',
    practiceAnswer: 'MIS',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm14_l2': {
    id: 'm14_l2',
    moduleId: 'm14',
    title: 'Interactive Dashboards',
    description: 'Assemble all items (KPI cards, charts, slicers, and lookup calculations) into a unified visual summary board.',
    learningObjectives: [
      'Structure clean layout containers',
      'Integrate pivot slicers with charts'
    ],
    examples: [
      'Tie slicers to both charts and tables so everything shifts on click.'
    ],
    tips: [
      'Hide grid lines on dashboard sheets (View -> uncheck Gridlines) for a clean SaaS interface.'
    ],
    commonMistakes: [
      'Leaving messy raw data rows on the dashboard sheet. Always separate calculation tabs from display tabs.'
    ],
    relatedFormula: 'Dashboard Layout',
    practiceInstructions: 'Type "DASHBOARD" in cell A1 to verify studying dashboard rules.',
    practiceAnswer: 'DASHBOARD',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 15: Job Ready Projects
  'm15_l1': {
    id: 'm15_l1',
    moduleId: 'm15',
    title: 'Payroll Calculator',
    description: 'Build a production salary sheet. Automate gross salary totals, tax deductions, and net payouts using IF, SUM, and rates.',
    learningObjectives: [
      'Calculate standard employee allowances',
      'Write tax bracket criteria rules using logical ranges',
      'Calculate net payouts'
    ],
    examples: [
      'Allowances: Basic * 40% HRA.',
      'Deductions: IF(Gross>100000, Gross*10%, Gross*5%)'
    ],
    tips: [
      'Use absolute cell references ($B$2) when mapping tax rates to a single input rate cell.'
    ],
    commonMistakes: [
      'Hardcoding values inside formulas. Always reference rate inputs from a separate configuration block.'
    ],
    relatedFormula: 'Complex Formulas',
    practiceInstructions: 'Type "PAYROLL" in cell A1 to verify payroll calculations review.',
    practiceAnswer: 'PAYROLL',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm15_l2': {
    id: 'm15_l2',
    moduleId: 'm15',
    title: 'GST Invoice Generator',
    description: 'Build a corporate invoice sheet. Calculate item subtotals, apply percentage discounts, and apply tax charges.',
    learningObjectives: [
      'Multiply items quantity by prices',
      'Apply discounts selectively',
      'Calculate CGST/SGST tax charges'
    ],
    examples: [
      'Subtotal = SUM(Item_Totals).',
      'GST Charge = Subtotal * 18%.'
    ],
    tips: [
      'Use IFERROR(formula, "") around invoice lookups to keep blank rows clean when no items are chosen.'
    ],
    commonMistakes: [
      'Calculating tax charges on the post-discount subtotal incorrectly.'
    ],
    relatedFormula: '=IFERROR(val, default)',
    practiceInstructions: 'Type "INVOICE" in cell A1 to confirm reviewing GST invoice calculators.',
    practiceAnswer: 'INVOICE',
    gridSetup: {
      'A1': { value: '' }
    }
  },

  // Module 16: Interview Preparation
  'm16_l1': {
    id: 'm16_l1',
    moduleId: 'm16',
    title: 'Corporate Excel Tests',
    description: 'Prepare for hiring tests. Learn common speed challenges, case studies, and corporate datasets used during recruitment.',
    learningObjectives: [
      'Complete tasks within time limits',
      'Solve multiple formulas (Lookups + aggregates) together'
    ],
    examples: [
      'Clean data column, write VLOOKUP search, and aggregate total profit in 5 minutes.'
    ],
    tips: [
      'Learn keyboard shortcuts (Alt+E+S to Paste Special, Alt+H+O+I to Auto-Fit columns) to save time.'
    ],
    commonMistakes: [
      'Failing to clean data first. Blank spaces in text fields break lookup searches.'
    ],
    relatedFormula: 'Speed Techniques',
    practiceInstructions: 'Type "TEST" in cell A1 to confirm reading screening test guides.',
    practiceAnswer: 'TEST',
    gridSetup: {
      'A1': { value: '' }
    }
  },
  'm16_l2': {
    id: 'm16_l2',
    moduleId: 'm16',
    title: 'Acing Technical Interviews',
    description: 'Common questions asked by hiring managers. Differentiate lookup formats, outline pivot limits, and explain dashboard architecture.',
    learningObjectives: [
      'Explain VLOOKUP vs XLOOKUP benefits',
      'Describe pivot table benefits',
      'Answer formula choice scenarios'
    ],
    examples: [
      'Q: Why use XLOOKUP over VLOOKUP? A: Safe leftwards searches, exact match default, no column index numbers.'
    ],
    tips: [
      'Be clear about formula syntax, error codes (e.g. #N/A vs #VALUE!), and absolute vs relative references.'
    ],
    commonMistakes: [
      'Struggling to define when to use a Pivot Table vs when to write SUMIFS formulas.'
    ],
    relatedFormula: 'Interview Guide',
    practiceInstructions: 'Type "INTERVIEW" in cell A1 to verify review of technical screening questions.',
    practiceAnswer: 'INTERVIEW',
    gridSetup: {
      'A1': { value: '' }
    }
  }
};
