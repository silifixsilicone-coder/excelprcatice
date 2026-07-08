'use client';

import React, { useState } from 'react';
import { FileSpreadsheet, Download, Check, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export const Projects: React.FC = () => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const templates = [
    { id: 'p1', name: 'Salary Sheet', desc: 'Employee payroll, gross pay, deductions & allowances calculator.', size: '48 KB', downloads: '12.4K', format: 'xlsx' },
    { id: 'p2', name: 'Attendance Sheet', desc: 'Monthly tracker with summary metrics and automated status flags.', size: '32 KB', downloads: '8.1K', format: 'xlsx' },
    { id: 'p3', name: 'GST Invoice', desc: 'Standard invoice generator with automated tax calculations and values.', size: '64 KB', downloads: '20.5K', format: 'xlsx' },
    { id: 'p4', name: 'Sales Report', desc: 'Monthly sales metrics, targets, commissions and margin trends.', size: '56 KB', downloads: '15.2K', format: 'xlsx' },
    { id: 'p5', name: 'Inventory', desc: 'Stock level counts, reorder alerts, supplier listings and costings.', size: '44 KB', downloads: '5.3K', format: 'xlsx' },
    { id: 'p6', name: 'Quotation', desc: 'Estimate generator with customizable parts lists and calculations.', size: '26 KB', downloads: '3.9K', format: 'xlsx' },
    { id: 'p7', name: 'Expense Tracker', desc: 'Categorized business or personal spending planner and summaries.', size: '28 KB', downloads: '9.7K', format: 'xlsx' },
    { id: 'p8', name: 'Purchase Register', desc: 'Vendor records, buying logs, tax summary and total aggregates.', size: '58 KB', downloads: '4.2K', format: 'xlsx' },
    { id: 'p9', name: 'Employee List', desc: 'Clean HR contact directories, hiring states and status counts.', size: '34 KB', downloads: '7.0K', format: 'xlsx' },
    { id: 'p10', name: 'Customer List', desc: 'Clean layout client lists with filters and CRM status logs.', size: '38 KB', downloads: '6.9K', format: 'xlsx' },
    { id: 'p11', name: 'MIS Dashboard', desc: 'Annual comparison dashboard tracking actuals vs budget trends.', size: '94 KB', downloads: '11.0K', format: 'xlsx' }
  ];

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    
    // Simulate premium mock download
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadedIds(prev => [...prev, id]);
      
      // Auto reset downloaded status after 3s
      setTimeout(() => {
        setDownloadedIds(prev => prev.filter(item => item !== id));
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-base text-foreground">Projects & Templates</span>
        <button className="text-xs text-primary hover:text-primary-hover font-bold transition-colors">
          View all
        </button>
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((tpl, idx) => {
          const isDownloading = downloadingId === tpl.id;
          const isDownloaded = downloadedIds.includes(tpl.id);
          
          return (
            <motion.div
              key={tpl.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card text-card-foreground border border-border p-4.5 rounded-custom shadow-sm hover:shadow-soft hover:border-primary/20 transition-all flex flex-col justify-between gap-4 group"
            >
              {/* Icon & File Type Header */}
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 text-primary flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-muted font-bold px-2 py-0.5 rounded-full uppercase">
                  {tpl.format}
                </span>
              </div>

              {/* Title & Desc */}
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                  {tpl.name}
                </h4>
                <p className="text-xs text-muted font-medium leading-relaxed line-clamp-2">
                  {tpl.desc}
                </p>
              </div>

              {/* Metrics (Size, Downloads) */}
              <div className="flex items-center gap-4 text-[10px] font-bold text-muted border-t border-border/60 pt-3">
                <span>Size: {tpl.size}</span>
                <span>•</span>
                <span>Downloads: {tpl.downloads}</span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button 
                  className="bg-slate-50 hover:bg-accent border border-border text-muted hover:text-foreground font-bold py-2 px-3 rounded-xl text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>
                <button
                  onClick={() => handleDownload(tpl.id)}
                  disabled={isDownloading}
                  className={`font-bold py-2 px-3 rounded-xl text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5
                    ${isDownloaded 
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-primary' 
                      : (isDownloading 
                        ? 'bg-slate-100 dark:bg-slate-800 text-muted border border-border cursor-wait'
                        : 'bg-primary hover:bg-primary-hover text-primary-foreground shadow-sm')}`}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Saved!
                    </>
                  ) : isDownloading ? (
                    'Downloading...'
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      Get Template
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
