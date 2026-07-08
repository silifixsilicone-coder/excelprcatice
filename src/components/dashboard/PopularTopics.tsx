'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { 
  FileSpreadsheet, Grid, Calculator, Binary, Search, 
  BarChart2, Table, Layout, ClipboardList, Download, ArrowRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const PopularTopics: React.FC = () => {
  const { setActiveTab } = useDashboard();

  const topics = [
    { id: 't1', title: 'Basic Excel', desc: 'Interface, rows, cells, and entering text/numbers', icon: FileSpreadsheet, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20' },
    { id: 't2', title: 'Formatting', desc: 'Cell styles, borders, alignments, and formats', icon: Grid, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' },
    { id: 't3', title: 'Formulas', desc: 'Basic math, cell references, and formula syntax', icon: Calculator, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/20' },
    { id: 't4', title: 'Logical', desc: 'IF, AND, OR, NOT and logical operators', icon: Binary, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/20' },
    { id: 't5', title: 'Lookup', desc: 'VLOOKUP, HLOOKUP, XLOOKUP, INDEX & MATCH', icon: Search, color: 'text-violet-600 bg-violet-50 dark:bg-violet-950/20' },
    { id: 't6', title: 'Charts', desc: 'Creating column, bar, line, pie, and dual axis graphs', icon: BarChart2, color: 'text-pink-600 bg-pink-50 dark:bg-pink-950/20' },
    { id: 't7', title: 'Pivot', desc: 'Pivot tables, slicers, calculations, and grouping', icon: Table, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/20' },
    { id: 't8', title: 'Dashboard', desc: 'Designing premium visual reporting tools in Excel', icon: Layout, color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/20' },
    { id: 't9', title: 'MIS Reports', desc: 'Aggregating large datasets into business insights', icon: ClipboardList, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/20' },
    { id: 't10', title: 'Templates', desc: 'Salary slip, GST invoice, and budgets downloads', icon: Download, color: 'text-slate-600 bg-slate-50 dark:bg-slate-900/60' },
  ];

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground">Popular Topics</span>
        <button className="text-xs text-primary hover:text-primary-hover font-bold transition-colors">
          View all
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {topics.map((topic, idx) => {
          const Icon = topic.icon;
          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="bg-card text-card-foreground border border-border p-4.5 rounded-custom shadow-sm hover:shadow-soft hover:border-primary/20 transition-all flex flex-col justify-between items-start gap-4 group"
            >
              {/* Icon Container */}
              <div className={`p-2.5 rounded-xl ${topic.color} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Title & Desc */}
              <div className="space-y-1.5 flex-1">
                <h4 className="text-xs font-extrabold text-foreground group-hover:text-primary transition-colors">
                  {topic.title}
                </h4>
                <p className="text-[10px] text-muted font-medium leading-relaxed">
                  {topic.desc}
                </p>
              </div>

              {/* CTA Link */}
              <button 
                onClick={() => setActiveTab('learn')}
                className="text-[10px] text-primary group-hover:text-primary-hover font-extrabold flex items-center gap-1 group/btn transition-colors mt-auto"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
