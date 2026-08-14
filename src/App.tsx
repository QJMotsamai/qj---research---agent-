import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ResearchForm } from "./components/ResearchForm";
import { ResearchProgress } from "./components/ResearchProgress";
import { ReportViewer } from "./components/ReportViewer";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { ResearchReport, ResearchRequestOptions } from "./types";
import { AlertTriangle, RotateCcw, Sparkles } from "lucide-react";

const STORAGE_KEY = "qj_research_agent_history_v1";

export default function App() {
  const [currentReport, setCurrentReport] = useState<ResearchReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeRequest, setActiveRequest] = useState<ResearchRequestOptions | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ResearchReport[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Load history from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load research history", e);
    }
  }, []);

  // Save history helper
  const saveToHistory = (newReport: ResearchReport) => {
    setHistory((prev) => {
      const updated = [newReport, ...prev.filter((r) => r.id !== newReport.id)].slice(0, 50);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save research history", e);
      }
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error("Failed to clear research history", e);
    }
  };

  const handleDeleteReport = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to update research history", e);
      }
      return updated;
    });
    if (currentReport?.id === id) {
      setCurrentReport(null);
    }
  };

  // Submit handler to call backend API
  const handleStartResearch = async (options: ResearchRequestOptions) => {
    setIsLoading(true);
    setActiveRequest(options);
    setError(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(options),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate research brief.");
      }

      const report: ResearchReport = data.report;
      setCurrentReport(report);
      saveToHistory(report);
    } catch (err: any) {
      console.error("Research brief execution error:", err);
      setError(err?.message || "An unexpected error occurred while communicating with the Gemini API.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewResearch = () => {
    setCurrentReport(null);
    setError(null);
    setIsLoading(false);
    setActiveRequest(null);
  };

  const handleSelectHistoricalReport = (report: ResearchReport) => {
    setCurrentReport(report);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F0F12] text-[#E0E0E6] font-sans selection:bg-[#4F46E5] selection:text-white">
      {/* Navigation Header */}
      <Navbar
        onNewResearch={handleNewResearch}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
        isGenerating={isLoading}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 md:py-12 flex flex-col justify-center">
        {/* Error Notification Card */}
        {error && (
          <div className="max-w-3xl mx-auto mb-6 sm:mb-8 w-full p-4 sm:p-5 bg-[#1A1A22] border border-rose-800 text-rose-300">
            <div className="flex items-start space-x-2.5 sm:space-x-3">
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Research Synthesis Interrupted
                </h4>
                <p className="text-xs text-[#D1D1D1] mt-1 leading-relaxed">{error}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                  {activeRequest && (
                    <button
                      onClick={() => handleStartResearch(activeRequest)}
                      className="inline-flex items-center space-x-1 text-[10px] font-bold uppercase tracking-wider text-white bg-[#4F46E5] hover:bg-[#4338CA] border border-[#6366F1] px-3 py-2 min-h-[36px] transition-colors cursor-pointer active:scale-95"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Retry Inquiry</span>
                    </button>
                  )}
                  <button
                    onClick={() => setError(null)}
                    className="text-[10px] font-bold uppercase tracking-wider text-[#8A8A99] hover:text-white transition-colors cursor-pointer py-1.5 px-2 min-h-[36px]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View Routing */}
        {isLoading && activeRequest ? (
          <ResearchProgress
            topic={activeRequest.topic}
            mode={activeRequest.mode}
            enableWebGrounding={activeRequest.enableWebGrounding}
            onCancel={handleNewResearch}
          />
        ) : currentReport ? (
          <ReportViewer
            report={currentReport}
            onNewResearch={handleNewResearch}
          />
        ) : (
          <ResearchForm
            onSubmit={handleStartResearch}
            isLoading={isLoading}
            initialTopic={activeRequest?.topic}
          />
        )}
      </main>

      {/* History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectReport={handleSelectHistoricalReport}
        onClearHistory={handleClearHistory}
        onDeleteReport={handleDeleteReport}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
