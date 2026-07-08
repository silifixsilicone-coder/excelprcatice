'use client';

import React from 'react';
import { 
  Calculator, Sigma, Type, BarChart3, 
  Table2, LayoutDashboard, MessageSquareCode, Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

export const QuickPractice: React.FC = () => {
  const practiceTypes = [
    { id: 'formula', label: 'Formula Practice', desc: 'SUM, AVERAGE, MIN, MAX', icon: Calculator, color: 'from-emerald-500 to-green-600', shadow: 'shadow-green-500/10' },
    { id: 'function', label: 'Function Practice', desc: 'VLOOKUP, XLOOKUP, INDEX', icon: Sigma, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-indigo-500/10' },
    { id: 'formatting', label: 'Formatting Practice', desc: 'Conditional styling, formats', icon: Type, color: 'from-violet-500 to-purple-600', shadow: 'shadow-purple-500/10' },
    { id: 'chart', label: 'Chart Practice', desc: 'Bar, Line, Pie & Combo charts', icon: BarChart3, color: 'from-amber-500 to-orange-600', shadow: 'shadow-orange-500/10' },
    { id: 'pivot', label: 'Pivot Table', desc: 'Data summaries & aggregations', icon: Table2, color: 'from-pink-500 to-rose-600', shadow: 'shadow-rose-500/10' },
    { id: 'dashboard', label: 'Dashboard Practice', desc: 'KPI cards & interactive filters', icon: LayoutDashboard, color: 'from-cyan-500 to-blue-600', shadow: 'shadow-cyan-500/10' },
    { id: 'interview', label: 'Interview Questions', desc: 'Common hiring tests & scenarios', icon: MessageSquareCode, color: 'from-slate-700 to-slate-900', shadow: 'shadow-slate-800/10' },
  ];

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground">Quick Practice</span>
        <button className="text-xs text-primary hover:text-primary-hover font-bold transition-colors">
          View all
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {practiceTypes.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`bg-card text-card-foreground border border-border p-4 rounded-custom shadow-sm hover:shadow-soft-lg hover:border-primary/20 transition-all flex flex-col justify-between cursor-pointer group`}
            >
              {/* Card Icon */}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-md ${item.shadow} group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Description & Label */}
              <div className="mt-4 space-y-1">
                <span className="text-xs font-extrabold text-foreground group-hover:text-primary transition-colors block">
                  {item.label}
                </span>
                <span className="text-[10px] text-muted font-medium block leading-snug line-clamp-2">
                  {item.desc}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
