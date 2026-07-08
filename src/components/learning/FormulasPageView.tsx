'use client';

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Search, Calculator, Play, BookOpen, Check, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

interface FormulaItem {
  name: string;
  category: string;
  diff: 'Beginner' | 'Intermediate' | 'Advanced';
  syntax: string;
  desc: string;
  ex: string;
  lessonId: string;
}

const formulaList: FormulaItem[] = [
  { name: 'SUM', category: 'Basic', diff: 'Beginner', syntax: '=SUM(range)', desc: 'Adds all numbers in a range of cells.', ex: '=SUM(E2:E6)', lessonId: 'm3_l1' },
  { name: 'AVERAGE', category: 'Basic', diff: 'Beginner', syntax: '=AVERAGE(range)', desc: 'Calculates the arithmetic mean of a range of cells.', ex: '=AVERAGE(D2:D6)', lessonId: 'm3_l2' },
  { name: 'IF', category: 'Logical', diff: 'Intermediate', syntax: '=IF(logical_test, val_if_true, val_if_false)', desc: 'Checks a condition and returns one value if true, another if false.', ex: '=IF(C2>2, 100, 0)', lessonId: 'm4_l1' },
  { name: 'AND', category: 'Logical', diff: 'Intermediate', syntax: '=AND(logical1, logical2)', desc: 'Returns TRUE if all arguments are true.', ex: '=AND(C2>2, D2>=1000)', lessonId: 'm4_l2' },
  { name: 'CONCAT', category: 'Text', diff: 'Intermediate', syntax: '=CONCAT(text1, text2, ...)', desc: 'Joins two or more text strings together.', ex: '=CONCAT(A2, " ", B2)', lessonId: 'm5_l1' },
  { name: 'LEFT', category: 'Text', diff: 'Intermediate', syntax: '=LEFT(text, num_chars)', desc: 'Extracts characters from the start of a text string.', ex: '=LEFT(A2, 2)', lessonId: 'm5_l2' },
  { name: 'TODAY', category: 'Date/Time', diff: 'Intermediate', syntax: '=TODAY()', desc: 'Returns the current date.', ex: '=TODAY()', lessonId: 'm6_l1' },
  { name: 'NETWORKDAYS', category: 'Date/Time', diff: 'Intermediate', syntax: '=NETWORKDAYS(start, end)', desc: 'Returns the number of working days between two dates, excluding weekends.', ex: '=NETWORKDAYS(A2, B2)', lessonId: 'm6_l2' },
  { name: 'VLOOKUP', category: 'Lookup', diff: 'Intermediate', syntax: '=VLOOKUP(val, table, col, match)', desc: 'Searches for a value in the first column and returns a value in the same row from another column.', ex: '=VLOOKUP("Monitor", A2:E6, 4, FALSE)', lessonId: 'm7_l1' },
  { name: 'XLOOKUP', category: 'Lookup', diff: 'Intermediate', syntax: '=XLOOKUP(val, lookup_arr, return_arr, [if_not_found])', desc: 'Modern search function looking up any columns and returning matching rows.', ex: '=XLOOKUP(A3, A2:A6, D2:D6)', lessonId: 'm7_l2' },
  { name: 'SUMIF', category: 'Math/Stats', diff: 'Intermediate', syntax: '=SUMIF(range, criteria, [sum_range])', desc: 'Adds cells specified by a given criteria filter.', ex: '=SUMIF(B2:B6, "Accessories", E2:E6)', lessonId: 'm8_l1' },
  { name: 'COUNTIF', category: 'Math/Stats', diff: 'Intermediate', syntax: '=COUNTIF(range, criteria)', desc: 'Counts cells that match a given criteria filter.', ex: '=COUNTIF(D2:D6, ">=1000")', lessonId: 'm8_l2' },
];

export const FormulasPageView: React.FC = () => {
  const { startPracticeForLesson, completedLessonIds } = useDashboard();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeDiff, setActiveDiff] = useState<string>('All');

  const categories = ['All', 'Basic', 'Logical', 'Text', 'Date/Time', 'Lookup', 'Math/Stats'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Filter formulas list
  const filteredFormulas = formulaList.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesDiff = activeDiff === 'All' || item.diff === activeDiff;
    return matchesSearch && matchesCat && matchesDiff;
  });

  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/30';
      case 'Intermediate':
        return 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/30';
      case 'Advanced':
        return 'bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900/30';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Title */}
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">Formula Lexicon</h2>
        <p className="text-sm text-muted mt-1">Study Excel syntax rules, review functional examples, and practice them inside the grid.</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted" />
          <input
            type="text"
            placeholder="Search formulas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-4 bg-card border border-border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
          />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer
                ${activeCategory === cat 
                  ? 'bg-primary text-primary-foreground border-primary' 
                  : 'bg-card border-border hover:bg-accent text-muted hover:text-foreground'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Formulas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFormulas.length === 0 ? (
          <div className="col-span-full p-8 text-center text-xs text-muted bg-card border border-border rounded-custom">
            No formulas found matching your filter constraints.
          </div>
        ) : (
          filteredFormulas.map((f) => {
            const isLessonCompleted = completedLessonIds.includes(f.lessonId);
            return (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card text-card-foreground border border-border p-5 rounded-custom shadow-sm flex flex-col justify-between gap-4 hover:border-primary/20 hover:shadow-soft transition-all"
              >
                {/* Header: Name, category, diff */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-muted font-bold px-2 py-0.5 rounded-full uppercase">
                      {f.category}
                    </span>
                    <h3 className="text-base font-extrabold text-foreground tracking-tight">{f.name}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyStyles(f.diff)}`}>
                      {f.diff}
                    </span>
                    {isLessonCompleted && (
                      <span className="p-1 rounded-full bg-emerald-500/10 text-primary border border-primary/20" title="Completed">
                        <Check className="w-3 h-3 stroke-[3px]" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Syntax & Desc */}
                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-border rounded-xl font-mono text-[11px] text-primary font-bold">
                    {f.syntax}
                  </div>
                  <p className="text-xs text-muted font-medium leading-relaxed">
                    {f.desc}
                  </p>
                </div>

                {/* Example Block */}
                <div className="p-3 bg-slate-50/55 dark:bg-slate-900/20 border border-border rounded-xl space-y-1 font-sans">
                  <span className="text-[9px] font-bold text-muted uppercase">Example usage:</span>
                  <div className="font-mono text-[10px] text-slate-700 dark:text-slate-300 break-all">
                    {f.ex}
                  </div>
                </div>

                {/* CTA Action */}
                <button
                  onClick={() => startPracticeForLesson(f.lessonId)}
                  className="w-full bg-slate-50 hover:bg-primary dark:bg-slate-900/60 dark:hover:bg-primary border border-border hover:border-primary text-muted hover:text-primary-foreground font-bold py-2.5 px-4 rounded-xl text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer group"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Practice Formula
                </button>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};
