'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Play, Clipboard, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  const { user, setActiveTab, dailyGoalProgress, dailyGoalCompleted } = useDashboard();

  return (
    <div className="relative overflow-hidden rounded-custom bg-gradient-to-br from-green-500 to-emerald-700 text-white p-8 md:p-10 shadow-soft-lg flex flex-col md:flex-row items-center justify-between gap-8 border border-green-600/10">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-950/10 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

      {/* Text details */}
      <div className="flex-1 space-y-5 md:space-y-6 z-10 max-w-lg">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold tracking-wide border border-white/10">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Excel Master Pathway</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Welcome back, {user.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-white/80 text-sm font-medium leading-relaxed">
            Continue your Excel learning journey. We have prepared specialized formula tasks and dashboard mockups for you today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button 
            onClick={() => setActiveTab('learn')}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-green-700 font-bold px-5 py-3 rounded-xl text-sm shadow-soft hover:shadow-soft-lg transition-all active:scale-[0.98] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Continue Learning
          </button>
          <button 
            onClick={() => setActiveTab('practice')}
            className="inline-flex items-center gap-2 bg-green-600/30 hover:bg-green-600/40 text-white font-bold px-5 py-3 rounded-xl text-sm border border-white/20 hover:border-white/40 transition-all backdrop-blur-sm active:scale-[0.98] cursor-pointer"
          >
            <Clipboard className="w-4 h-4" />
            Resume Practice
          </button>
        </div>

        {/* Integrated Daily Goal Tracker */}
        <div className="pt-4 border-t border-white/10 max-w-xs space-y-1.5 font-sans">
          <div className="flex items-center justify-between text-[11px] font-bold text-white/90">
            <span>Daily Goal (1 Lesson)</span>
            <span>{dailyGoalCompleted ? '100% Complete' : '0%'}</span>
          </div>
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white transition-all duration-500" style={{ width: `${dailyGoalProgress * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Vector SaaS Spreadsheets & Charts Illustration (100% SVG) */}
      <div className="w-full md:w-auto flex justify-center items-center z-10 shrink-0">
        <motion.div
          initial={{ y: 15, rotate: -2 }}
          animate={{ y: [0, 15, 0], rotate: [-2, 0, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative max-w-[280px] md:max-w-[320px]"
        >
          <svg
            width="280"
            height="180"
            viewBox="0 0 280 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-2xl"
          >
            {/* Spreadsheet Back Board */}
            <rect x="10" y="20" width="220" height="140" rx="14" fill="#0f172a" fillOpacity="0.4" />
            <rect x="20" y="10" width="220" height="140" rx="14" fill="#ffffff" fillOpacity="0.15" />
            <rect x="20" y="10" width="220" height="140" rx="14" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />

            {/* Grid Elements */}
            {/* Toolbar */}
            <rect x="30" y="20" width="200" height="15" rx="4" fill="#ffffff" fillOpacity="0.2" />
            <circle cx="40" cy="27.5" r="3" fill="#16a34a" />
            <circle cx="50" cy="27.5" r="3" fill="#ffffff" fillOpacity="0.5" />
            <rect x="60" y="25" width="25" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.5" />

            {/* Spreadsheet Grid Lines */}
            <line x1="30" y1="45" x2="230" y2="45" stroke="#ffffff" strokeOpacity="0.2" />
            <line x1="30" y1="65" x2="230" y2="65" stroke="#ffffff" strokeOpacity="0.2" />
            <line x1="30" y1="85" x2="230" y2="85" stroke="#ffffff" strokeOpacity="0.2" />
            <line x1="30" y1="105" x2="230" y2="105" stroke="#ffffff" strokeOpacity="0.2" />
            <line x1="30" y1="125" x2="230" y2="125" stroke="#ffffff" strokeOpacity="0.2" />

            <line x1="80" y1="45" x2="80" y2="140" stroke="#ffffff" strokeOpacity="0.2" />
            <line x1="140" y1="45" x2="140" y2="140" stroke="#ffffff" strokeOpacity="0.2" />
            <line x1="190" y1="45" x2="190" y2="140" stroke="#ffffff" strokeOpacity="0.2" />

            {/* Selected Cell Accent */}
            <rect x="140" y="65" width="50" height="20" fill="#16a34a" fillOpacity="0.3" stroke="#10b981" strokeWidth="1.5" />

            {/* Grid data blocks */}
            <rect x="40" y="52" width="30" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            <rect x="95" y="52" width="35" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            <rect x="150" y="52" width="25" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            
            <rect x="40" y="72" width="25" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            <rect x="95" y="72" width="30" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            
            <rect x="40" y="92" width="30" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            <rect x="95" y="92" width="20" height="6" rx="3" fill="#ffffff" fillOpacity="0.4" />
            <rect x="150" y="92" width="30" height="6" rx="3" fill="#ffffff" fillOpacity="0.6" />

            {/* 3D Floating Pie Chart overlay (non-copyrighted) */}
            <g filter="drop-shadow(0px 8px 16px rgba(0,0,0,0.25))">
              <rect x="140" y="80" width="120" height="80" rx="10" fill="#ffffff" />
              <rect x="140" y="80" width="120" height="80" rx="10" stroke="#f1f5f9" strokeWidth="1" />
              
              {/* Mini chart titles */}
              <rect x="150" y="90" width="40" height="6" rx="3" fill="#cbd5e1" />
              <rect x="150" y="100" width="60" height="4" rx="2" fill="#e2e8f0" />

              {/* Pie Chart SVG representation */}
              <circle cx="215" cy="120" r="22" fill="#e2e8f0" />
              {/* Green active slice */}
              <path d="M 215 120 L 215 98 A 22 22 0 0 1 237 120 Z" fill="#16a34a" />
              {/* Blue secondary slice */}
              <path d="M 215 120 L 237 120 A 22 22 0 0 1 215 142 Z" fill="#3b82f6" />
              {/* Orange slice */}
              <path d="M 215 120 L 215 142 A 22 22 0 0 1 193 120 Z" fill="#f59e0b" />
            </g>

            {/* Floating analytical line/trend chart */}
            <g filter="drop-shadow(0px 6px 12px rgba(0,0,0,0.15))">
              <rect x="25" y="105" width="90" height="60" rx="8" fill="#131b2e" fillOpacity="0.9" stroke="#1e293b" strokeWidth="1" />
              <path d="M35 150 L50 135 L65 140 L80 120 L95 130 L105 115" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
              {/* Dots on line chart */}
              <circle cx="50" cy="135" r="2" fill="#ffffff" />
              <circle cx="80" cy="120" r="2" fill="#ffffff" />
              <circle cx="105" cy="115" r="2" fill="#ffffff" />
            </g>
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
