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

  const filteredHistory = history.filter(
    (item) =>
      item.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.executiveSummary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const modeColor: Record<string, string> = {
    comprehensive: "from-indigo-500/20 to-violet-500/5 text-indigo-300 border-indigo-500/20",
    executive: "from-amber-500/20 to-orange-500/5 text-amber-300 border-amber-500/20",
    technical: "from-cyan-500/20 to-teal-500/5 text-cyan-300 border-cyan-500/20",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end no-print">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: "fadeInUp 0.2s ease-out" }}
      />

      {/* Panel */}
      <div
        className="relative w-full max-w-md h-full flex flex-col border-l border-white/[0.08] shadow-2xl"
        style={{
          background: "linear-gradient(180deg, rgba(12,12,24,0.95) 0%, rgba(8,8,16,0.98) 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          animation: "slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <style>{`
          @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>

        {/* Header */}
        <div className="p-5 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-500/25">
              <Clock className="h-4 w-4 text-indigo-300" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm tracking-tight">Brief Archive</h3>
              <p className="text-[10px] text-[#6b6d85] font-mono uppercase tracking-wider">
                {history.length} saved {history.length === 1 ? "brief" : "briefs"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close archive drawer"
            className="btn-3d btn-ghost p-2 rounded-lg min-h-[38px] min-w-[38px] flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search */}
        {history.length > 0 && (
          <div className="p-4 border-b border-white/[0.06]">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#555770]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search archive…"
                className="w-full input-field pl-10 pr-3 py-2.5 text-sm"
              />
            </div>
          </div>
        )}

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-20 px-4">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-4">
                <FileText className="h-7 w-7 text-[#3a3c52]" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#8b8da3]">
                No Archived Briefs
              </p>
              <p className="text-[11px] text-[#555770] mt-2 max-w-[240px] mx-auto leading-relaxed">
                Completed intelligence briefs save here automatically for quick retrieval.
              </p>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="text-center py-12 text-xs text-[#6b6d85] font-mono uppercase">
              No briefs matching "{searchQuery}"
            </div>
          ) : (
            filteredHistory.map((report) => (
              <div
                key={report.id}
                className="group p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-[#555770] mb-2">
                  <span
                    className={`font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-gradient-to-br ${
                      modeColor[report.methodology.mode] || modeColor.comprehensive
                    }`}
                  >
                    {report.methodology.mode}
                  </span>
                  <span>{new Date(report.timestamp).toLocaleDateString()}</span>
                </div>
                <h4
                  onClick={() => {
                    onSelectReport(report);
                    onClose();
                  }}
                  className="text-[13px] font-bold text-white line-clamp-2 cursor-pointer group-hover:text-indigo-300 transition-colors leading-snug"
                >
                  {report.topic}
                </h4>
                <p className="text-[11px] text-[#6b6d85] mt-1.5 line-clamp-2 leading-relaxed">
                  {report.executiveSummary}
                </p>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.05]">
                  <button
                    onClick={() => {
                      onSelectReport(report);
                      onClose();
                    }}
                    className="btn-3d inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400 hover:text-indigo-300 cursor-pointer"
                  >
                    <span>Open Brief</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteReport(report.id);
                    }}
                    className="text-[#555770] hover:text-rose-400 p-1.5 rounded-md hover:bg-rose-500/10 transition-colors cursor-pointer"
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

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#555770]">
              {history.length} saved
            </span>
            <button
              onClick={() => {
                if (window.confirm("Clear all saved research briefs?")) onClearHistory();
              }}
              className="text-[10px] font-bold uppercase tracking-wider text-rose-400/80 hover:text-rose-300 transition-colors cursor-pointer"
            >
              Clear Archive
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
