import React, { useState, useRef, useEffect } from "react";
import { Search, Sparkles, SlidersHorizontal, Globe, BookOpen, Layers, ShieldCheck, ChevronDown, ChevronUp, AlertCircle } from "lucide-react";
import { SampleQueries } from "./SampleQueries";
import { ResearchRequestOptions } from "../types";

interface ResearchFormProps {
  onSubmit: (options: ResearchRequestOptions) => void;
  isLoading: boolean;
  initialTopic?: string;
}

export const ResearchForm: React.FC<ResearchFormProps> = ({
  onSubmit,
  isLoading,
  initialTopic = "",
}) => {
  const [topic, setTopic] = useState(initialTopic);
  const [mode, setMode] = useState<"comprehensive" | "executive" | "technical">("comprehensive");
  const [enableWebGrounding, setEnableWebGrounding] = useState(false);
  const [focusContext, setFocusContext] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!topic.trim()) {
      setValidationError("Please enter a research inquiry or vector.");
      textareaRef.current?.focus();
      return;
    }
    setValidationError(null);
    onSubmit({
      topic: topic.trim(),
      mode,
      enableWebGrounding,
      focusContext: focusContext.trim(),
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSelectSample = (sampleTopic: string, sampleMode: "comprehensive" | "executive" | "technical") => {
    setTopic(sampleTopic);
    setMode(sampleMode);
    setValidationError(null);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Intro Header */}
      <div className="text-left mb-4 sm:mb-6 border-b border-[#2A2A30] pb-4 sm:pb-6">
        <div className="flex items-center space-x-2 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#6366F1] mb-1.5 sm:mb-2">
          <Sparkles className="h-3 w-3 text-[#6366F1] shrink-0" />
          <span className="truncate">Autonomous AI Research &amp; Intelligence</span>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white uppercase">
          Synthesize Intelligence <span className="text-[#4F46E5]">Vector</span>
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-[#8A8A99] max-w-2xl leading-relaxed">
          Formulate your research hypothesis, technical challenge, or market inquiry. The engine will decompose the problem, synthesize multi-domain evidence, and output a structured strategic brief.
        </p>
      </div>

      {/* Main Input Form Card */}
      <div className="border border-[#2A2A30] bg-[#111116] p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
          {/* Primary Textarea */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label
                htmlFor="research-topic-input"
                className="text-[10px] font-bold text-[#636370] uppercase tracking-widest"
              >
                Input Vector
              </label>
              <span className="text-[10px] font-mono text-[#4A4A55]">
                CHARS: {topic.length}
              </span>
            </div>
            <div className="relative">
              <textarea
                id="research-topic-input"
                ref={textareaRef}
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                rows={4}
                placeholder="Enter your research inquiry here... e.g. Comparative analysis of carbon capture technologies: direct air capture vs point-source mineralization viability by 2030."
                className={`w-full bg-[#1A1A22] border rounded-none p-3.5 sm:p-4 text-base sm:text-sm text-[#D1D1D1] placeholder:text-[#4A4A55] focus:outline-none transition-colors resize-y min-h-[110px] sm:min-h-[120px] ${
                  validationError
                    ? "border-rose-500 focus:border-rose-400"
                    : "border-[#2A2A30] focus:border-[#4F46E5]"
                }`}
              />
            </div>
            {validationError && (
              <div className="flex items-center space-x-1.5 text-rose-400 text-xs mt-1 font-mono">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}
            <div className="text-[10px] font-mono text-[#4A4A55] hidden sm:block">
              KEYBOARD SHORTCUT: <span className="text-[#8A8A99]">⌘+Enter</span> / <span className="text-[#8A8A99]">Ctrl+Enter</span> TO EXECUTE
            </div>
          </div>

          {/* Research Mode Selection */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#636370] uppercase tracking-widest block">
              Synthesis Archetype
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              <button
                type="button"
                id="mode-comprehensive-btn"
                onClick={() => setMode("comprehensive")}
                className={`p-3.5 sm:p-4 text-left border transition-all cursor-pointer min-h-[44px] active:scale-[0.99] ${
                  mode === "comprehensive"
                    ? "bg-[#1A1A22] border-[#4F46E5] text-white shadow-sm ring-1 ring-[#4F46E5]"
                    : "bg-[#14141A] border-[#2A2A30] text-[#8A8A99] hover:border-[#3A3A45] hover:text-[#D1D1D1]"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <Layers className={`h-3.5 w-3.5 ${mode === "comprehensive" ? "text-[#6366F1]" : "text-[#636370]"}`} />
                  <span className="text-[9px] uppercase tracking-wider font-mono text-[#636370]">01 // Mode</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider">Comprehensive</div>
                <div className="text-[10px] text-[#636370] mt-0.5 sm:mt-1">Holistic multi-tier analysis</div>
              </button>

              <button
                type="button"
                id="mode-executive-btn"
                onClick={() => setMode("executive")}
                className={`p-3.5 sm:p-4 text-left border transition-all cursor-pointer min-h-[44px] active:scale-[0.99] ${
                  mode === "executive"
                    ? "bg-[#1A1A22] border-[#4F46E5] text-white shadow-sm ring-1 ring-[#4F46E5]"
                    : "bg-[#14141A] border-[#2A2A30] text-[#8A8A99] hover:border-[#3A3A45] hover:text-[#D1D1D1]"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <BookOpen className={`h-3.5 w-3.5 ${mode === "executive" ? "text-[#6366F1]" : "text-[#636370]"}`} />
                  <span className="text-[9px] uppercase tracking-wider font-mono text-[#636370]">02 // Mode</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider">Executive Strategy</div>
                <div className="text-[10px] text-[#636370] mt-0.5 sm:mt-1">Strategic ROI &amp; action drivers</div>
              </button>

              <button
                type="button"
                id="mode-technical-btn"
                onClick={() => setMode("technical")}
                className={`p-3.5 sm:p-4 text-left border transition-all cursor-pointer min-h-[44px] active:scale-[0.99] ${
                  mode === "technical"
                    ? "bg-[#1A1A22] border-[#4F46E5] text-white shadow-sm ring-1 ring-[#4F46E5]"
                    : "bg-[#14141A] border-[#2A2A30] text-[#8A8A99] hover:border-[#3A3A45] hover:text-[#D1D1D1]"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <ShieldCheck className={`h-3.5 w-3.5 ${mode === "technical" ? "text-[#6366F1]" : "text-[#636370]"}`} />
                  <span className="text-[9px] uppercase tracking-wider font-mono text-[#636370]">03 // Mode</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider">Technical Deep-Dive</div>
                <div className="text-[10px] text-[#636370] mt-0.5 sm:mt-1">Architectures &amp; trade-offs</div>
              </button>
            </div>
          </div>

          {/* Web Grounding Toggle & Advanced Options Accordion */}
          <div className="pt-3 sm:pt-4 border-t border-[#2A2A30]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              {/* Web Grounding Toggle */}
              <label 
                htmlFor="web-grounding-toggle"
                className="flex items-center space-x-3 cursor-pointer select-none py-1"
              >
                <div className="relative inline-flex items-center">
                  <input
                    type="checkbox"
                    id="web-grounding-toggle"
                    checked={enableWebGrounding}
                    onChange={(e) => setEnableWebGrounding(e.target.checked)}
                    disabled={isLoading}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-[#1A1A22] border border-[#2A2A30] peer-focus:outline-none peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-[#8A8A99] after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-[#4F46E5] peer-checked:border-[#6366F1] peer-checked:after:bg-white"></div>
                </div>
                <div className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#D1D1D1]">
                  <Globe className="h-3.5 w-3.5 text-[#6366F1] shrink-0" />
                  <span>Live Web Grounding</span>
                  <span className="text-[10px] text-[#636370] font-mono hidden xs:inline">
                    (Google Search)
                  </span>
                </div>
              </label>

              {/* Advanced Focus Context Trigger */}
              <button
                type="button"
                id="toggle-advanced-btn"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center space-x-1.5 text-[10px] uppercase font-bold tracking-widest text-[#8A8A99] hover:text-white transition-colors self-start sm:self-auto cursor-pointer min-h-[36px] py-1"
              >
                <SlidersHorizontal className="h-3 w-3 text-[#6366F1] shrink-0" />
                <span>{showAdvanced ? "Hide Constraints" : "Add Constraints / Context"}</span>
                {showAdvanced ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
            </div>

            {/* Expandable Focus Context Input */}
            {showAdvanced && (
              <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-[#1A1A22] border border-[#2A2A30]">
                <label
                  htmlFor="focus-context-input"
                  className="block text-[10px] font-bold text-[#636370] uppercase tracking-widest mb-1.5"
                >
                  Specific Context, Target Geography, or Constraints (Optional)
                </label>
                <input
                  id="focus-context-input"
                  type="text"
                  value={focusContext}
                  onChange={(e) => setFocusContext(e.target.value)}
                  disabled={isLoading}
                  placeholder="e.g. Focus on emerging African tech hubs, 2024-2026 horizon, latency limits"
                  className="w-full bg-[#111116] border border-[#2A2A30] px-3 py-2.5 text-base sm:text-xs text-[#D1D1D1] placeholder:text-[#4A4A55] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              id="start-research-submit-btn"
              disabled={isLoading}
              className="w-full min-h-[48px] py-3.5 sm:py-4 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] transition-colors border border-[#6366F1] flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 active:scale-[0.99]"
            >
              {isLoading ? (
                <>
                  <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Synthesizing Intelligence Brief...</span>
                </>
              ) : (
                <>
                  <Search className="h-3.5 w-3.5 text-indigo-200 shrink-0" />
                  <span>Start Research Mission</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Geometric Balance Quote Callout */}
        <div className="p-3.5 sm:p-4 border-l-2 border-[#4F46E5] bg-[#1A1A22]">
          <p className="text-[10px] sm:text-[11px] text-[#8A8A99] leading-relaxed italic">
            "Leveraging Gemini architecture with domain decomposition to synthesize complex datasets into actionable strategic intelligence."
          </p>
        </div>
      </div>

      {/* Preset Inquiries for immediate test */}
      <SampleQueries onSelectQuery={handleSelectSample} />
    </div>
  );
};

