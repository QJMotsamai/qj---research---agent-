import React from "react";
import { Sparkles, History, PlusCircle } from "lucide-react";

interface NavbarProps {
  onNewResearch: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  isGenerating: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNewResearch,
  onOpenHistory,
  historyCount,
  isGenerating,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#2A2A30] bg-[#14141A] backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand identity */}
        <div
          onClick={onNewResearch}
          className="flex cursor-pointer items-center space-x-2 sm:space-x-3 group min-w-0"
          id="navbar-brand-button"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center bg-[#1A1A22] border border-[#2A2A30] text-white transition-colors group-hover:border-[#4F46E5]">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#6366F1]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <h1 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-white uppercase truncate">
                QJ Research Agent
              </h1>
              <span className="inline-flex items-center bg-[#1A1A22] px-1.5 py-0.2 text-[9px] sm:text-[10px] font-mono text-[#8A8A99] border border-[#2A2A30] shrink-0">
                v0.2
              </span>
            </div>
            <p className="text-[9px] sm:text-[10px] text-[#8A8A99] tracking-wider sm:tracking-widest uppercase font-medium truncate hidden xs:block">
              Generative AI Research &amp; Intelligence
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
          {/* Status badge */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 bg-[#1A1A22] border border-[#2A2A30] px-2 sm:px-3 py-1.5 min-h-[36px]">
            <div
              className={`h-2 w-2 rounded-full shrink-0 ${
                isGenerating ? "bg-amber-400 animate-ping" : "bg-emerald-500"
              }`}
            ></div>
            <span className="text-[9px] sm:text-[10px] text-[#8A8A99] font-mono uppercase tracking-tight hidden md:inline">
              {isGenerating ? "System: Synthesizing" : "System: Operational"}
            </span>
          </div>

          {/* History Button */}
          <button
            id="navbar-history-btn"
            onClick={onOpenHistory}
            className="flex items-center justify-center space-x-1 sm:space-x-1.5 bg-[#1A1A22] border border-[#2A2A30] px-2.5 sm:px-3 py-2 min-h-[38px] text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#E0E0E6] hover:border-[#4F46E5] hover:text-white transition-colors cursor-pointer active:scale-95"
            title="View Past Research Briefs"
            aria-label="View Past Research Briefs"
          >
            <History className="h-3.5 w-3.5 text-[#8A8A99]" />
            <span className="hidden sm:inline">Briefs</span>
            {historyCount > 0 && (
              <span className="ml-0.5 sm:ml-1 bg-[#4F46E5] px-1.5 py-0.2 text-[9px] font-mono font-bold text-white">
                {historyCount}
              </span>
            )}
          </button>

          {/* New Research CTA */}
          <button
            id="navbar-new-research-btn"
            onClick={onNewResearch}
            className="flex items-center justify-center space-x-1 sm:space-x-1.5 bg-[#4F46E5] hover:bg-[#4338CA] border border-[#6366F1] px-2.5 sm:px-4 py-2 min-h-[38px] text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-[0.15em] text-white transition-colors cursor-pointer active:scale-95"
            aria-label="New Research Brief"
          >
            <PlusCircle className="h-3.5 w-3.5 text-indigo-200 shrink-0" />
            <span className="hidden xs:inline">New Brief</span>
            <span className="xs:hidden">New</span>
          </button>
        </div>
      </div>
    </header>
  );
};

