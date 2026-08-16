import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ResearchForm } from "./components/ResearchForm";
import { ResearchProgress } from "./components/ResearchProgress";
import { ReportViewer } from "./components/ReportViewer";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { ResearchReport, ResearchRequestOptions } from "./types";
import { AlertTriangle, RotateCcw } from "lucide-react";

const STORAGE_KEY = "qj_research_agent_history_v1";

export default function App() {
  const [currentReport, setCurrentReport] = useState<ResearchReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeRequest, setActiveRequest] = useState<ResearchRequestOptions | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ResearchReport[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setHistory(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to load research history", e);
    }
  }, []);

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
    if (currentReport?.id === id) setCurrentReport(null);
  };

  const handleStartResearch = async (options: ResearchRequestOptions) => {
    setIsLoading(true);
    setActiveRequest(options);
    setError(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
    <div className="relative min-h-screen flex flex-col text-[#eef0ff] font-sans">
      <AnimatedBackground />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar
          onNewResearch={handleNewResearch}
          onOpenHistory={() => setIsHistoryOpen(true)}
          historyCount={history.length}
          isGenerating={isLoading}
        />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 md:py-14 flex flex-col justify-center">
          {error && (
            <div className="max-w-3xl mx-auto mb-6 sm:mb-8 w-full glass-card p-4 sm:p-5 border-rose-500/30 animate-fade-in-up">
              <div className="flex items-start space-x-3">
                <div className="shrink-0 mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/15 border border-rose-500/30">
                  <AlertTriangle className="h-4 w-4 text-rose-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                    Research Synthesis Interrupted
                  </h4>
                  <p className="text-xs sm:text-sm text-[#b8bad0] mt-1 leading-relaxed">{error}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {activeRequest && (
                      <button
                        onClick={() => handleStartResearch(activeRequest)}
                        className="btn-3d btn-primary inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Retry Inquiry</span>
                      </button>
                    )}
                    <button
                      onClick={() => setError(null)}
                      className="btn-3d btn-ghost text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isLoading && activeRequest ? (
            <ResearchProgress
              topic={activeRequest.topic}
              mode={activeRequest.mode}
              enableWebGrounding={activeRequest.enableWebGrounding}
              onCancel={handleNewResearch}
            />
          ) : currentReport ? (
            <ReportViewer report={currentReport} onNewResearch={handleNewResearch} />
          ) : (
            <ResearchForm
              onSubmit={handleStartResearch}
              isLoading={isLoading}
              initialTopic={activeRequest?.topic}
            />
          )}
        </main>

        <HistoryDrawer
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          history={history}
          onSelectReport={handleSelectHistoricalReport}
          onClearHistory={handleClearHistory}
          onDeleteReport={handleDeleteReport}
        />

        <Footer />
      </div>
    </div>
  );
}
