import React, { useState } from "react";
import { X, Clock, Trash2, ArrowUpRight, Search, FileText } from "lucide-react";
import { ResearchReport } from "../types";

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: ResearchReport[];
  onSelectReport: (report: ResearchReport) => void;
  onClearHistory: () => void;
  onDeleteReport: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectReport,
  onClearHistory,
  onDeleteReport,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const filteredHistory = history.filter((item) =>
    item.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.executiveSummary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-[#14141A] h-full shadow-2xl flex flex-col justify-between border-l border-[#2A2A30]">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#2A2A30] flex items-center justify-between bg-[#111116]">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-[#6366F1]" />
            <h3 className="font-bold uppercase tracking-wider text-white text-xs sm:text-sm">
              Brief Archive
            </h3>
            <span className="text-[10px] font-mono bg-[#1A1A22] text-[#8A8A99] border border-[#2A2A30] px-2 py-0.5 font-bold">
              {history.length}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close archive drawer"
            className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#8A8A99] hover:text-white hover:bg-[#1A1A22] transition-colors cursor-pointer border border-transparent hover:border-[#2A2A30] active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Bar */}
        {history.length > 0 && (
          <div className="p-3.5 sm:p-4 border-b border-[#2A2A30] bg-[#111116]">
            <div className="relative">
              <Search className="h-3.5 w-3.5 absolute left-3 top-3 text-[#636370]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search archive..."
                className="w-full pl-9 pr-3 py-2 text-base sm:text-xs bg-[#1A1A22] border border-[#2A2A30] text-[#D1D1D1] placeholder:text-[#4A4A55] focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </div>
        )}

        {/* Briefs List */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3 bg-[#0F0F12]">
          {history.length === 0 ? (
            <div className="text-center py-16 px-4">
              <FileText className="h-8 w-8 text-[#2A2A30] mx-auto mb-3" />
              <p className="text-xs font-bold uppercase tracking-widest text-[#8A8A99]">No Archived Briefs</p>
              <p className="text-[11px] text-[#636370] mt-1">
                Completed intelligence briefs will automatically save locally for immediate retrieval.
              </p>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="text-center py-12 text-xs text-[#636370] font-mono uppercase">
              No briefs matching "{searchQuery}"
            </div>
          ) : (
            filteredHistory.map((report) => (
              <div
                key={report.id}
                className="p-3.5 bg-[#14141A] border border-[#2A2A30] hover:border-[#4F46E5] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#636370] mb-1">
                    <span className="font-bold text-[#6366F1] bg-[#111116] border border-[#2A2A30] px-1.5 py-0.2 uppercase">
                      {report.methodology.mode}
                    </span>
                    <span>{new Date(report.timestamp).toLocaleDateString()}</span>
                  </div>
                  <h4
                    onClick={() => {
                      onSelectReport(report);
                      onClose();
                    }}
                    className="text-xs font-bold text-white line-clamp-2 cursor-pointer group-hover:text-[#6366F1] transition-colors mt-1 uppercase"
                  >
                    {report.topic}
                  </h4>
                  <p className="text-[11px] text-[#8A8A99] mt-1 line-clamp-2 leading-relaxed">
                    {report.executiveSummary}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#2A2A30]">
                  <button
                    onClick={() => {
                      onSelectReport(report);
                      onClose();
                    }}
                    className="inline-flex items-center space-x-1 text-[10px] font-bold uppercase tracking-wider text-[#6366F1] hover:text-indigo-400 cursor-pointer min-h-[36px] py-1 active:scale-95"
                  >
                    <span>Open Brief</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteReport(report.id);
                    }}
                    className="text-[#636370] hover:text-rose-400 p-2 min-h-[36px] min-w-[36px] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                    title="Delete brief"
                    aria-label="Delete brief"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-[#2A2A30] bg-[#111116] flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#636370]">
              {history.length} SAVED {history.length === 1 ? "BRIEF" : "BRIEFS"}
            </span>
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to clear all saved research briefs?")) {
                  onClearHistory();
                }
              }}
              className="text-[10px] font-bold uppercase tracking-wider text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
            >
              Clear Archive
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

