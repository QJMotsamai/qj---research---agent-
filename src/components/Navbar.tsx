import React from "react";
import { History, PlusCircle } from "lucide-react";
import { Logo } from "./Logo";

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
    <header className="sticky top-0 z-30 w-full no-print">
      <div
        className="absolute inset-0 border-b border-white/5"
        style={{
          background: "rgba(8, 8, 18, 0.65)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      />
      <div className="relative mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div
          onClick={onNewResearch}
          className="flex cursor-pointer items-center space-x-3 group min-w-0"
          id="navbar-brand-button"
        >
          <div className="transition-transform duration-300 group-hover:scale-105">
            <Logo size={40} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2">
              <h1 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-white truncate">
                QJ <span className="text-gradient">Research Agent</span>
              </h1>
              <span className="hidden sm:inline-flex items-center bg-white/5 border border-white/10 px-1.5 py-0.5 text-[9px] font-mono text-[#8b8da3] rounded-md">
                v0.2
              </span>
            </div>
            <p className="text-[9px] sm:text-[10px] text-[#6b6d85] tracking-[0.18em] uppercase font-medium truncate hidden xs:block">
              Generative AI Research &amp; Intelligence
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          {/* Status */}
          <div className="hidden md:flex items-center space-x-2 bg-white/[0.04] border border-white/[0.06] px-3 py-2 rounded-xl">
            <div className="relative flex h-2 w-2">
              {isGenerating && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-ping" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  isGenerating ? "bg-amber-400" : "bg-emerald-400"
                }`}
              />
            </div>
            <span className="text-[10px] text-[#8b8da3] font-mono uppercase tracking-wider">
              {isGenerating ? "Synthesizing" : "Operational"}
            </span>
          </div>

          {/* History */}
          <button
            id="navbar-history-btn"
            onClick={onOpenHistory}
            className="btn-3d btn-ghost flex items-center justify-center space-x-1.5 px-3 sm:px-4 py-2 rounded-xl text-[11px] font-semibold tracking-wide min-h-[40px]"
            title="View Past Research Briefs"
            aria-label="View Past Research Briefs"
          >
            <History className="h-4 w-4 text-[#8b8da3]" />
            <span className="hidden sm:inline">Briefs</span>
            {historyCount > 0 && (
              <span className="ml-0.5 bg-gradient-to-br from-indigo-500 to-violet-600 text-white px-1.5 py-0.5 text-[9px] font-mono font-bold rounded-md min-w-[18px] text-center">
                {historyCount}
              </span>
            )}
          </button>

          {/* New Brief CTA */}
          <button
            id="navbar-new-research-btn"
            onClick={onNewResearch}
            className="btn-3d btn-primary flex items-center justify-center space-x-1.5 px-3 sm:px-5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider min-h-[40px]"
            aria-label="New Research Brief"
          >
            <PlusCircle className="h-4 w-4 shrink-0" />
            <span className="hidden xs:inline">New Brief</span>
            <span className="xs:hidden">New</span>
          </button>
        </div>
      </div>
    </header>
  );
};
