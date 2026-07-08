'use client';

import React from 'react';
import { Globe, MessageSquare, Briefcase, HelpCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-card border-t border-border mt-12 py-8 px-6 text-card-foreground">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Section */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold text-sm text-foreground">Path Excel</span>
          <span className="text-xs text-muted font-medium">Learn • Practice • Master</span>
        </div>

        {/* Center Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted font-medium">
          <a href="#" className="hover:text-foreground transition-colors">About Us</a>
          <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-foreground transition-colors">Contact Support</a>
        </div>

        {/* Right Section: Social icons & copyright */}
        <div className="flex items-center gap-4 text-muted">
          <a href="#" className="hover:text-foreground transition-all hover:scale-110" aria-label="Twitter">
            <MessageSquare className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-foreground transition-all hover:scale-110" aria-label="LinkedIn">
            <Briefcase className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-foreground transition-all hover:scale-110" aria-label="GitHub">
            <Globe className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-foreground transition-all hover:scale-110" aria-label="Help">
            <HelpCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-border/60 text-center text-[11px] text-muted-foreground font-medium">
        &copy; {new Date().getFullYear()} Path Excel. All rights reserved. Not affiliated with Microsoft Corporation.
      </div>
    </footer>
  );
};
