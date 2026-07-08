'use client';

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Search, Bell, Globe, Menu, X, Check, ShieldAlert, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const {
    user,
    language,
    setLanguage,
    searchQuery,
    setSearchQuery,
    notifications,
    markNotificationsAsRead,
    sidebarOpen,
    setSidebarOpen,
    isPremium
  } = useDashboard();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const languages = [
    { code: 'english', label: 'English' },
    { code: 'marathi', label: 'मराठी' },
    { code: 'hindi', label: 'हिंदी' }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const currentLangLabel = languages.find(l => l.code === language)?.label || 'मराठी';

  if (showMobileSearch) {
    return (
      <header className="sticky top-0 z-30 w-full h-[76px] border-b border-border bg-card text-card-foreground flex items-center gap-3 px-4 shadow-sm">
        <button 
          onClick={() => setShowMobileSearch(false)}
          className="p-2 rounded-xl hover:bg-accent text-muted hover:text-foreground transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search lessons, formulas, templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-slate-900 border border-border rounded-custom text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
            autoFocus
          />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 w-full h-[76px] border-b border-border bg-card/85 backdrop-blur-md text-card-foreground flex items-center justify-between px-6 shadow-sm">
      {/* Left side: Hamburger (mobile/tablet) & Search bar */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 rounded-xl hover:bg-accent text-muted hover:text-foreground transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Large Search Bar */}
        <div className="relative w-full max-sm:hidden">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search lessons, formulas, templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-slate-900 border border-border rounded-custom text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
          />
        </div>
      </div>

      {/* Right side: Language, Notifications, User Profile info */}
      <div className="flex items-center gap-4">
        {/* Mobile Search Button (simplified icon) */}
        <button 
          onClick={() => setShowMobileSearch(true)}
          className="sm:hidden p-2.5 rounded-xl hover:bg-accent text-muted transition-all cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => {
              setShowLangDropdown(!showLangDropdown);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border hover:bg-accent transition-all text-sm font-semibold text-muted hover:text-foreground"
          >
            <Globe className="w-4 h-4" />
            <span className="max-sm:hidden">{currentLangLabel}</span>
          </button>
          
          <AnimatePresence>
            {showLangDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-custom shadow-soft-lg py-1 z-50 font-sans"
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLangDropdown(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-accent flex items-center justify-between
                      ${language === lang.code ? 'text-primary font-bold bg-primary/5' : 'text-foreground'}`}
                  >
                    {lang.label}
                    {language === lang.code && <Check className="w-3.5 h-3.5 text-primary" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications Icon with count */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowLangDropdown(false);
              if (!showNotifications && unreadCount > 0) {
                // Mark read shortly
                markNotificationsAsRead();
              }
            }}
            className="p-2.5 rounded-xl border border-border hover:bg-accent text-muted hover:text-foreground transition-all relative flex items-center justify-center"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-card">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-custom shadow-soft-lg overflow-hidden z-50 font-sans"
              >
                <div className="p-4 border-b border-border bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                  <span className="font-bold text-sm text-foreground">Notifications</span>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="p-1 rounded-lg hover:bg-accent text-muted"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-border">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-muted">No new alerts</div>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className={`p-4 hover:bg-accent/50 transition-colors flex gap-2.5 ${!n.read ? 'bg-primary/5' : ''}`}>
                        <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div className="flex flex-col gap-1">
                          <p className="text-xs text-foreground font-medium leading-relaxed">{n.title}</p>
                          <span className="text-[10px] text-muted">{n.time}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Vertical divider */}
        <div className="h-8 w-[1px] bg-border max-sm:hidden" />

        {/* User profile avatar, levels and XP */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end max-sm:hidden">
            <span className="text-sm font-bold text-foreground leading-none">{user.name}</span>
            <div className="flex items-center gap-1.5 mt-1 text-xs">
              <span className="text-muted font-medium capitalize">{user.level}</span>
              <span className="text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded-full">
                {user.xp}/{user.maxXp} XP
              </span>
            </div>
          </div>
          
          {/* Avatar Container */}
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-primary/20 overflow-hidden flex items-center justify-center hover:border-primary transition-colors">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">SP</span>
            </div>
            {isPremium && (
              <span className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-full p-0.5 border border-card">
                <Crown className="w-2.5 h-2.5" />
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
