export interface Level {
  levelNum: number;
  name: string;
  xpRequired: number;
  title: string;
  description: string;
}

export const levels: Level[] = [
  { levelNum: 1, name: "Excel Basics", xpRequired: 300, title: "Spreadsheet Novice", description: "Getting familiar with grids, rows, cells, and basic text inputs." },
  { levelNum: 2, name: "Formatting", xpRequired: 400, title: "Style Apprentice", description: "Making sheets look professional with alignments, borders, and custom formatting." },
  { levelNum: 3, name: "Basic Formulas", xpRequired: 500, title: "Formula Apprentice", description: "Writing basic calculations using SUM, AVERAGE, MIN, and MAX." },
  { levelNum: 4, name: "Logical Formulas", xpRequired: 600, title: "Logic Builder", description: "Adding conditional logic using IF, AND, OR, and nested checks." },
  { levelNum: 5, name: "Text Functions", xpRequired: 700, title: "String Manipulator", description: "Cleaning and slicing text cells using LEFT, RIGHT, MID, and CONCAT." },
  { levelNum: 6, name: "Date & Time", xpRequired: 800, title: "Time Tracker", description: "Calculating project schedules and durations with TODAY, DATE, and NETWORKDAYS." },
  { levelNum: 7, name: "Lookup Functions", xpRequired: 900, title: "Data Finder", description: "Searching tables using VLOOKUP, HLOOKUP, and modern XLOOKUP." },
  { levelNum: 8, name: "Math & Statistical", xpRequired: 1000, title: "Data Analyst", description: "Advanced aggregate counting and logic using SUMIFS, COUNTIFS, and AVERAGEIFS." },
  { levelNum: 9, name: "Data Handling", xpRequired: 1100, title: "Data Wrangler", description: "Sorting, filtering, deduplicating, and formatting raw tables." },
  { levelNum: 10, name: "Conditional Formatting", xpRequired: 1200, title: "Visualizer", description: "Highlighting cells automatically based on custom rules and color scales." },
  { levelNum: 11, name: "Data Validation", xpRequired: 1300, title: "Quality Controller", description: "Creating drop-down selectors and strict input limits for error prevention." },
  { levelNum: 12, name: "Charts", xpRequired: 1400, title: "Graph Designer", description: "Plotting data using column, bar, trend lines, and combined axis charts." },
  { levelNum: 13, name: "Pivot Tables", xpRequired: 1500, title: "Pivot Wizard", description: "Summarizing massive data sets using drag-and-drop Pivot tables." },
  { levelNum: 14, name: "Dashboard & MIS", xpRequired: 1600, title: "MIS Reporting Manager", description: "Building interactive KPI reports with slicers and visual highlights." },
  { levelNum: 15, name: "Job Ready Projects", xpRequired: 1800, title: "Excel Professional", description: "Assembling payroll sheets, GST invoice generators, and budget trackers." },
  { levelNum: 16, name: "Interview Preparation", xpRequired: 2000, title: "Excel Master", description: "Acing speed tests, case studies, and common corporate interview scenarios." }
];
