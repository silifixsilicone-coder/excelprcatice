'use client';

import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { 
  Home, BookOpen, Calculator, Target, FileSpreadsheet, 
  Trophy, FolderOpen, FileText, TrendingUp, Award, 
  Crown, Settings, Sparkles, Moon, Sun, ChevronLeft, LogOut, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const { 
    activeTab, setActiveTab, 
    theme, setTheme, 
    sidebarOpen, setSidebarOpen,
    isPremium, setIsPremium
  } = useDashboard();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'formulas', label: 'Formulas', icon: Calculator },
    { id: 'practice', label: 'Practice', icon: Target },
    { id: 'templates', label: 'Templates', icon: FolderOpen },
    { id: 'exams', label: 'Exams', icon: FileText },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'leaderboard', label: 'Leaderboard', icon: Crown },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 z-50 h-screen border-r border-border bg-card text-card-foreground transition-all duration-300 ease-in-out flex flex-col
        ${sidebarOpen ? 'w-[280px] translate-x-0' : 'w-[80px] max-lg:-translate-x-full'}
        max-lg:shadow-2xl`}
    >
      {/* Sidebar Header */}
      <div className="p-5 border-b border-border flex items-center justify-between relative">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-soft shrink-0">
            <span className="text-xl">P</span>
          </div>
          {sidebarOpen && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col"
            >
              <span className="font-bold text-lg tracking-tight leading-none text-foreground flex items-center gap-1.5">
                Path Excel
                {isPremium && (
                  <span className="text-[10px] bg-amber-500 text-white font-medium px-1.5 py-0.5 rounded-full uppercase tracking-wider scale-90">
                    Pro
                  </span>
                )}
              </span>
              <span className="text-xs text-muted font-medium mt-0.5">Learn • Practice • Master</span>
            </motion.div>
          )}
        </div>

        {/* Close Button on mobile */}
        <button 
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-xl hover:bg-accent text-muted hover:text-foreground transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Collapse Button (desktop only) */}
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 bg-card border border-border text-muted hover:text-foreground w-6 h-6 rounded-full flex items-center justify-center shadow-soft hover:shadow-soft-lg transition-all max-lg:hidden"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${!sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1 scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                  setSidebarOpen(false);
                }
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-custom transition-all group relative
                ${isActive 
                  ? 'bg-primary text-primary-foreground font-semibold shadow-soft shadow-primary/20' 
                  : 'hover:bg-accent hover:text-accent-foreground text-muted font-medium'
                }`}
            >
              <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-105 ${isActive ? 'text-primary-foreground' : 'text-muted group-hover:text-foreground'}`} />
              
              {sidebarOpen ? (
                <span className="text-sm truncate">{item.label}</span>
              ) : (
                /* Tooltip for collapsed mode */
                <div className="absolute left-16 bg-slate-900 text-white text-xs py-1.5 px-3 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-soft z-50 font-sans">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-border bg-slate-50/50 dark:bg-slate-900/10 space-y-4">
        {/* Upgrade Card */}
        {sidebarOpen && !isPremium && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-custom bg-gradient-to-br from-emerald-50 to-green-100/50 border border-green-200 dark:from-emerald-950/20 dark:to-green-900/10 dark:border-green-900/30 flex flex-col gap-3 shadow-sm relative overflow-hidden"
          >
            <div className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full bg-primary/10 blur-xl" />
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm text-green-900 dark:text-green-300">Upgrade to Premium</span>
            </div>
            <p className="text-xs text-green-800/80 dark:text-green-400/70 leading-relaxed font-medium">
              Unlock professional formulas, practice sheets, and direct PDF certificates.
            </p>
            <button 
              onClick={() => setIsPremium(true)}
              className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold py-2 px-3 rounded-xl text-xs shadow-soft transition-all active:scale-[0.98]"
            >
              Get Unlimited Access
            </button>
          </motion.div>
        )}

        {/* Dark Mode & Quick Profile Toggles */}
        <div className="flex items-center justify-between gap-2">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className="p-2 rounded-xl border border-border bg-card text-muted hover:text-foreground hover:bg-accent transition-all flex items-center justify-center shadow-soft"
                title="Toggle Dark Mode"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-foreground">Theme Mode</span>
                <span className="text-[10px] text-muted font-medium capitalize">{theme} Theme</span>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="w-full py-2.5 rounded-custom border border-border bg-card text-muted hover:text-foreground hover:bg-accent transition-all flex items-center justify-center shadow-soft"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          )}

          {sidebarOpen && isPremium && (
            <button
              onClick={() => setIsPremium(false)}
              className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all flex items-center justify-center"
              title="Logout Premium"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
