'use client';

import { 
  FileSpreadsheet, Calculator, BarChart3, Briefcase, 
  Package, Receipt, LineChart, GraduationCap, Shield 
} from 'lucide-react';

export interface Career {
  id: string;
  name: string;
  description: string;
  skillLevel: 'Basic' | 'Intermediate' | 'Advanced';
  timeEstimate: string;
  iconName: string;
}

export const careersData: Career[] = [
  {
    id: 'data-entry',
    name: 'Data Entry Operator',
    description: 'Master fast keyboard shortcuts, raw text sorting, list cleanups, and cell entries formatting.',
    skillLevel: 'Basic',
    timeEstimate: '3 Weeks',
    iconName: 'FileSpreadsheet'
  },
  {
    id: 'accountant',
    name: 'Accountant',
    description: 'Master ledger aggregates, depreciation schedules, salary calculations, and tax templates.',
    skillLevel: 'Intermediate',
    timeEstimate: '8 Weeks',
    iconName: 'Calculator'
  },
  {
    id: 'mis-executive',
    name: 'MIS Executive',
    description: 'Master multi-criteria summaries, lookups, reporting macros, and executive reporting controls.',
    skillLevel: 'Advanced',
    timeEstimate: '8 Weeks',
    iconName: 'BarChart3'
  },
  {
    id: 'office-admin',
    name: 'Office Administrator',
    description: 'Manage staff schedules, attendance planners, contact indexes, and inventory ledgers.',
    skillLevel: 'Intermediate',
    timeEstimate: '6 Weeks',
    iconName: 'Briefcase'
  },
  {
    id: 'store-manager',
    name: 'Store Manager',
    description: 'Track inventories, stock warnings, orders, deliveries, and cost estimates.',
    skillLevel: 'Basic',
    timeEstimate: '4 Weeks',
    iconName: 'Package'
  },
  {
    id: 'billing-exec',
    name: 'Billing Executive',
    description: 'Create standard invoices, calculate rates, itemize bills, and apply discounts.',
    skillLevel: 'Basic',
    timeEstimate: '5 Weeks',
    iconName: 'Receipt'
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst Beginner',
    description: 'Conduct analysis, clean datasets, build pivot charts, and map trends.',
    skillLevel: 'Advanced',
    timeEstimate: '10 Weeks',
    iconName: 'LineChart'
  },
  {
    id: 'student',
    name: 'Student',
    description: 'Learn grids navigation, mathematical functions, grades templates, and projects formatting.',
    skillLevel: 'Basic',
    timeEstimate: '6 Weeks',
    iconName: 'GraduationCap'
  },
  {
    id: 'business-owner',
    name: 'Business Owner',
    description: 'Build budgeting forecasts, customer sheets, MIS trend trackers, and invoice planners.',
    skillLevel: 'Intermediate',
    timeEstimate: '8 Weeks',
    iconName: 'Shield'
  }
];
