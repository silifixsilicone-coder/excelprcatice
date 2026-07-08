'use client';

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { lessonsData } from '@/data/lessons';
import { 
  Undo2, Redo2, ChevronDown, Bold, Italic, 
  AlignLeft, AlignCenter, AlignRight, Sigma, 
  MoreHorizontal, Play, RotateCcw, Check, Sparkles, HelpCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PracticeArea: React.FC = () => {
  const { 
    spreadsheet, 
    setSpreadsheet, 
    updateActiveCellFormula, 
    evaluateActiveCellFormula, 
    resetSpreadsheetTask,
    startPracticeForLesson,
    addToastNotification,
    user
  } = useDashboard();

  const [activeFont, setActiveFont] = useState('Calibri');
  const [activeSize, setActiveSize] = useState('11');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');

  // Expanded rows and columns matching the 650px spreadsheet viewport request
  const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  const activeSheet = spreadsheet.activeSheet;
  const activeCell = spreadsheet.activeCell;
  const gridData = spreadsheet.grid[activeSheet] || {};
  const currentCellData = gridData[activeCell] || { value: '', formula: '' };

  const handleCellClick = (cellRef: string) => {
    setSpreadsheet(prev => ({
      ...prev,
      activeCell: cellRef,
      formulaInput: prev.grid[activeSheet]?.[cellRef]?.formula || prev.grid[activeSheet]?.[cellRef]?.value?.toString() || ''
    }));
    
    // Read style settings from clicked cell if any
    const cellStyle = gridData[cellRef]?.style;
    if (cellStyle) {
      setIsBold(!!cellStyle.bold);
      setIsItalic(!!cellStyle.italic);
      if (cellStyle.align) setAlignment(cellStyle.align);
    } else {
      setIsBold(false);
      setIsItalic(false);
    }
  };

  const handleFormulaInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateActiveCellFormula(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      evaluateActiveCellFormula();
    }
  };

  const applyCellFormatting = (type: 'bold' | 'italic' | 'align', value?: any) => {
    setSpreadsheet(prev => {
      const sheet = prev.activeSheet;
      const cell = prev.activeCell;
      const cellData = prev.grid[sheet]?.[cell] || { value: '' };
      const currentStyle = cellData.style || {};

      let updatedStyle = { ...currentStyle };
      if (type === 'bold') {
        updatedStyle.bold = !currentStyle.bold;
        setIsBold(updatedStyle.bold);
      } else if (type === 'italic') {
        updatedStyle.italic = !currentStyle.italic;
        setIsItalic(updatedStyle.italic);
      } else if (type === 'align') {
        updatedStyle.align = value;
        setAlignment(value);
      }

      return {
        ...prev,
        grid: {
          ...prev.grid,
          [sheet]: {
            ...prev.grid[sheet],
            [cell]: {
              ...cellData,
              style: updatedStyle
            }
          }
        }
      };
    });
  };

  // Pre-fill SUM formula helper
  const handleAutoSumClick = () => {
    if (activeCell === 'E7' && activeSheet === 'Sheet1') {
      updateActiveCellFormula('=SUM(E2:E6)');
    } else if (activeCell === 'B6' && activeSheet === 'Sheet2') {
      updateActiveCellFormula('=SUM(B2:B5)');
    }
  };

  // Hint Notification click trigger
  const handleHintClick = () => {
    const hintText = spreadsheet.expectedAnswer 
      ? `Try typing "${spreadsheet.expectedAnswer}" in cell ${activeCell}.`
      : `Enter the correct formula aggregate inside active cell ${activeCell}.`;
    addToastNotification(`💡 Hint: ${hintText}`);
  };

  // Next Task loader
  const handleNextTaskClick = () => {
    const lessonIds = Object.keys(lessonsData);
    const currentIndex = lessonIds.indexOf(spreadsheet.activeLessonId || '');
    if (currentIndex !== -1 && currentIndex < lessonIds.length - 1) {
      const nextId = lessonIds[currentIndex + 1];
      startPracticeForLesson(nextId);
      addToastNotification(`➡️ Loaded next task: "${lessonsData[nextId].title}"`);
    } else {
      addToastNotification(`🎉 All curriculum practice sheets completed!`);
    }
  };

  return (
    <div className="bg-card text-card-foreground border border-border rounded-custom shadow-soft overflow-hidden flex flex-col font-sans">
      {/* 1. SPREADSHEET TOOLBAR */}
      <div className="px-4 py-2 border-b border-border bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between flex-wrap gap-2 text-muted">
        {/* Undo Redo */}
        <div className="flex items-center gap-1.5 pr-3 border-r border-border/80">
          <button className="p-1.5 rounded-lg hover:bg-accent text-muted hover:text-foreground transition-all">
            <Undo2 className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-accent text-muted hover:text-foreground transition-all">
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* Font controls */}
        <div className="flex items-center gap-2 pr-3 border-r border-border/80 flex-wrap">
          {/* Font dropdown */}
          <div className="relative">
            <button className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/80 hover:bg-accent text-xs font-semibold text-foreground bg-card">
              <span>{activeFont}</span>
              <ChevronDown className="w-3 h-3 text-muted" />
            </button>
          </div>
          {/* Font size dropdown */}
          <div className="relative">
            <button className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-border/80 hover:bg-accent text-xs font-semibold text-foreground bg-card">
              <span>{activeSize}</span>
              <ChevronDown className="w-3 h-3 text-muted" />
            </button>
          </div>
        </div>

        {/* Font styling */}
        <div className="flex items-center gap-1.5 pr-3 border-r border-border/80">
          <button 
            onClick={() => applyCellFormatting('bold')}
            className={`p-1.5 rounded-lg hover:bg-accent hover:text-foreground transition-all ${isBold ? 'bg-primary/10 text-primary hover:bg-primary/15' : ''}`}
          >
            <Bold className="w-4 h-4" />
          </button>
          <button 
            onClick={() => applyCellFormatting('italic')}
            className={`p-1.5 rounded-lg hover:bg-accent hover:text-foreground transition-all ${isItalic ? 'bg-primary/10 text-primary hover:bg-primary/15' : ''}`}
          >
            <Italic className="w-4 h-4" />
          </button>
        </div>

        {/* Alignment */}
        <div className="flex items-center gap-1.5 pr-3 border-r border-border/80">
          <button 
            onClick={() => applyCellFormatting('align', 'left')}
            className={`p-1.5 rounded-lg hover:bg-accent hover:text-foreground transition-all ${alignment === 'left' ? 'bg-primary/10 text-primary hover:bg-primary/15' : ''}`}
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button 
            onClick={() => applyCellFormatting('align', 'center')}
            className={`p-1.5 rounded-lg hover:bg-accent hover:text-foreground transition-all ${alignment === 'center' ? 'bg-primary/10 text-primary hover:bg-primary/15' : ''}`}
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button 
            onClick={() => applyCellFormatting('align', 'right')}
            className={`p-1.5 rounded-lg hover:bg-accent hover:text-foreground transition-all ${alignment === 'right' ? 'bg-primary/10 text-primary hover:bg-primary/15' : ''}`}
          >
            <AlignRight className="w-4 h-4" />
          </button>
        </div>

        {/* AutoSum & More */}
        <div className="flex items-center gap-1.5">
          <button 
            onClick={handleAutoSumClick}
            className="p-1.5 rounded-lg hover:bg-accent hover:text-foreground transition-all flex items-center gap-1 bg-emerald-500/10 text-primary border border-primary/20 hover:bg-emerald-500/20"
            title="Auto Sum"
          >
            <Sigma className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-accent text-muted hover:text-foreground transition-all">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. FORMULA BAR (Pinned & Always Visible) */}
      <div className="flex items-center border-b border-border bg-card h-10 px-3 shrink-0">
        {/* Active Cell Reference Indicator */}
        <div className="w-12 text-sm font-bold text-slate-700 dark:text-slate-300 border-r border-border pr-2 flex items-center justify-center">
          {activeCell}
        </div>
        {/* fx symbol */}
        <div className="w-8 text-center italic text-muted font-serif font-bold text-sm border-r border-border pr-2 ml-2 select-none">
          fx
        </div>
        {/* Formula Input */}
        <input
          type="text"
          placeholder="Enter formula or cell value (e.g. =SUM(E2:E6))"
          value={spreadsheet.formulaInput}
          onChange={handleFormulaInputChange}
          onKeyDown={handleKeyPress}
          className="flex-1 h-full px-3 text-sm focus:outline-none bg-transparent font-mono text-foreground"
        />
      </div>

      {/* 3. SPREADSHEET GRID (Fixed 650px Height Viewport) */}
      <div className="overflow-auto w-full h-[350px] lg:h-[650px] border-b border-border bg-slate-50/10">
        <table className="w-full border-collapse border-spacing-0 select-none text-xs text-foreground bg-card">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900/60 sticky top-0 z-20">
              {/* Corner Empty cell */}
              <th className="w-10 h-7 border border-border text-center font-semibold text-muted text-[10px] bg-slate-50 dark:bg-slate-900 sticky left-0 z-30"></th>
              {/* Column labels */}
              {cols.map((col) => (
                <th 
                  key={col} 
                  className="min-w-[100px] h-7 border border-border text-center font-bold text-slate-600 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-900/30"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                {/* Row label (Sticky left column) */}
                <td className="w-10 h-7 bg-slate-50 dark:bg-slate-900/60 border border-border text-center font-bold text-slate-600 dark:text-slate-400 sticky left-0 z-10">
                  {row}
                </td>
                {/* Column cells */}
                {cols.map((col) => {
                  const cellRef = `${col}${row}`;
                  const cell = gridData[cellRef] || { value: '', formula: '' };
                  const isSelected = activeCell === cellRef;
                  
                  // Apply formatting styles
                  const style: React.CSSProperties = {};
                  if (cell.style?.bold) style.fontWeight = 'bold';
                  if (cell.style?.italic) style.fontStyle = 'italic';
                  if (cell.style?.align) style.textAlign = cell.style.align;
                  if (cell.style?.backgroundColor) style.backgroundColor = cell.style.backgroundColor;

                  return (
                    <td
                      key={cellRef}
                      onClick={() => handleCellClick(cellRef)}
                      style={style}
                      className={`h-7 border border-border px-2 align-middle cursor-cell select-none truncate font-sans transition-all relative
                        ${isSelected ? 'outline outline-2 outline-primary outline-offset-[-2px] z-10 bg-primary/5' : 'hover:bg-slate-50/50 dark:hover:bg-slate-900/20'}
                        ${cell.style?.backgroundColor ? '' : (row === 1 ? 'text-white' : '')}
                      `}
                    >
                      {cell.value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. SHEET TABS SELECTOR */}
      <div className="flex items-center justify-between border-b border-border bg-slate-50 dark:bg-slate-900/60 px-4 h-9 shrink-0">
        <div className="flex items-center gap-1">
          {/* Navigation icons */}
          <div className="flex items-center border-r border-border pr-2 mr-2 text-muted">
            <button className="p-1 hover:text-foreground hover:bg-accent rounded transition-all">
              &lt;
            </button>
            <button className="p-1 hover:text-foreground hover:bg-accent rounded transition-all">
              &gt;
            </button>
          </div>
          {/* Sheets tabs */}
          {['Sheet1', 'Sheet2', 'Sheet3'].map((sheetName) => (
            <button
              key={sheetName}
              onClick={() => {
                setSpreadsheet(prev => ({
                  ...prev,
                  activeSheet: sheetName,
                  activeCell: sheetName === 'Sheet1' ? 'E7' : (sheetName === 'Sheet2' ? 'B6' : 'A1'),
                  formulaInput: prev.grid[sheetName]?.[sheetName === 'Sheet1' ? 'E7' : (sheetName === 'Sheet2' ? 'B6' : 'A1')]?.formula || ''
                }));
              }}
              className={`px-3.5 h-9 text-xs font-bold transition-all border-b-2 flex items-center justify-center
                ${activeSheet === sheetName 
                  ? 'border-primary text-primary bg-card font-extrabold' 
                  : 'border-transparent text-muted hover:text-foreground hover:bg-accent/40'}`}
            >
              {sheetName}
            </button>
          ))}
          {/* Add Sheet */}
          <button className="p-1 hover:text-foreground hover:bg-accent rounded transition-all text-muted font-bold ml-1">
            +
          </button>
        </div>
      </div>

      {/* 5. PRACTICE TASK DESCRIPTION PANEL (Task Panel Stays Below Spreadsheet) */}
      <div className="p-4 bg-slate-50 dark:bg-slate-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans shrink-0">
        {/* Task description */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className={`p-2 rounded-xl border shrink-0 mt-0.5
            ${spreadsheet.taskCompleted 
              ? 'bg-green-500/10 text-primary border-primary/20' 
              : 'bg-primary/10 text-primary border-primary/20'}`}>
            {spreadsheet.taskCompleted ? <Check className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted font-bold tracking-wider uppercase">Active Task Instructions</p>
            <p className="text-sm font-bold text-foreground mt-0.5 leading-snug">
              {activeSheet === 'Sheet1' 
                ? 'Calculate the total amount in cell E7 using SUM formula.' 
                : 'Calculate the total monthly budget in cell B6 using SUM formula.'}
            </p>
          </div>
        </div>

        {/* Action Controls: Hint, Check Answer, Next Task */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0 w-full sm:w-auto justify-end">
          <button
            onClick={handleHintClick}
            className="px-4 py-3 rounded-xl border border-border bg-card hover:bg-slate-50 dark:hover:bg-slate-900 text-muted hover:text-foreground font-extrabold text-xs transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5"
            title="Get Formula Hint"
          >
            <span>💡 Hint</span>
          </button>

          {spreadsheet.taskCompleted && (
            <button
              onClick={resetSpreadsheetTask}
              className="p-3 rounded-xl border border-border bg-card text-muted hover:text-foreground transition-all flex items-center justify-center cursor-pointer"
              title="Reset Task"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={evaluateActiveCellFormula}
            className={`font-extrabold text-xs py-3 px-5 rounded-xl transition-all shadow-soft flex items-center gap-2 w-full sm:w-auto justify-center active:scale-[0.98] cursor-pointer
              ${spreadsheet.taskCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-primary hover:bg-primary-hover text-primary-foreground'}`}
          >
            {spreadsheet.taskCompleted ? (
              <>
                <Check className="w-4 h-4 stroke-[3px]" />
                Task Solved!
              </>
            ) : (
              'Check Answer'
            )}
          </button>

          <button
            onClick={handleNextTaskClick}
            className="bg-slate-950 dark:bg-slate-100 text-white dark:text-slate-950 hover:opacity-90 font-extrabold text-xs py-3 px-4.5 rounded-xl transition-all shadow-soft flex items-center gap-1.5 active:scale-[0.98] cursor-pointer"
            title="Load Next Task"
          >
            <span>Next Task ➡️</span>
          </button>
        </div>
      </div>

      {/* Confetti Success Banner */}
      <AnimatePresence>
        {spreadsheet.taskCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="bg-gradient-to-r from-emerald-500 to-green-600 text-white p-3 px-4 flex items-center justify-between font-sans shrink-0"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span className="text-xs font-bold tracking-wide">
                Awesome! Level up complete: +150 XP rewarded and First Challenge unlocked.
              </span>
            </div>
            <span className="text-[10px] bg-white/20 border border-white/20 font-bold px-2 py-0.5 rounded-full">
              Streak: 🔥 {user.streak} Days
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
