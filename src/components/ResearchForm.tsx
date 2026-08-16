import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  Globe,
  BookOpen,
  Layers,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Zap,
} from "lucide-react";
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
    if (initialTopic) setTopic(initialTopic);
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

  const handleSelectSample = (
    sampleTopic: string,
    sampleMode: "comprehensive" | "executive" | "technical"
  ) => {
    setTopic(sampleTopic);
    setMode(sampleMode);
    setValidationError(null);
    textareaRef.current?.focus();
  };

  const modes = [
    {
      id: "comprehensive" as const,
      label: "Comprehensive",
      desc: "Holistic multi-tier analysis",
      icon: Layers,
      num: "01",
    },
    {
      id: "executive" as const,
      label: "Executive Strategy",
      desc: "Strategic ROI & action drivers",
      icon: BookOpen,
      num: "02",
    },
    {
      id: "technical" as const,
      label: "Technical Deep-Dive",
      desc: "Architectures & trade-offs",
      icon: ShieldCheck,
      num: "03",
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in-up">
      {/* Hero */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-[#a5a7c0] mb-5">
          <Sparkles className="h-3 w-3 text-indigo-400" />
          <span>Autonomous AI Research &amp; Intelligence</span>
          <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
          Synthesize{" "}
          <span className="text-gradient">Intelligence</span>
          <br className="hidden sm:block" /> in Seconds
        </h2>

        <p className="mt-4 text-sm sm:text-base text-[#8b8da3] max-w-2xl mx-auto leading-relaxed">
          Enter any research question, hypothesis, or market inquiry. The agent
          decomposes the problem, synthesizes multi-domain evidence, and produces
          a structured strategic brief — complete with findings, risks, and recommendations.
        </p>
      </div>

      {/* Main card */}
      <div className="glass-card p-5 sm:p-7 md:p-9">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Textarea */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="research-topic-input"
                className="text-[10px] font-bold text-[#6b6d85] uppercase tracking-[0.2em]"
              >
                Research Inquiry
              </label>
              <span className="text-[10px] font-mono text-[#4a4c63]">
                {topic.length} chars
              </span>
            </div>
            <div className="relative group">
              <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-indigo-500/30 via-violet-500/20 to-cyan-500/30 opacity-0 group-focus-within:opacity-100 blur-sm transition-opacity" />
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
                placeholder="e.g. Comparative analysis of carbon capture technologies: direct air capture vs point-source mineralization viability by 2030..."
                className={`relative w-full input-field p-4 text-sm sm:text-base text-[#d8daf0] resize-y min-h-[120px] sm:min-h-[130px] ${
                  validationError ? "!border-rose-500/60 !shadow-[0_0_0_3px_rgba(244,63,94,0.1)]" : ""
                }`}
              />
            </div>
            {validationError && (
              <div className="flex items-center gap-1.5 text-rose-400 text-xs mt-1 font-medium">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}
            <div className="text-[10px] font-mono text-[#4a4c63] hidden sm:block">
              <span className="text-[#6b6d85]">⌘/Ctrl + Enter</span> to execute
            </div>
          </div>

          {/* Mode selector */}
          <div className="space-y-2.5">
            <label className="text-[10px] font-bold text-[#6b6d85] uppercase tracking-[0.2em] block">
              Synthesis Mode
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {modes.map((m) => {
                const active = mode === m.id;
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    id={`mode-${m.id}-btn`}
                    onClick={() => setMode(m.id)}
                    className={`tilt-card relative p-4 text-left rounded-xl border transition-all cursor-pointer overflow-hidden ${
                      active
                        ? "border-indigo-500/60 bg-gradient-to-br from-indigo-500/15 to-violet-600/5 shadow-[0_0_24px_rgba(99,102,241,0.2)]"
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                    }`}
                  >
                    {active && (
                      <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/20 rounded-full blur-2xl -translate-y-8 translate-x-8" />
                    )}
                    <div className="relative flex items-center gap-2 mb-2">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          active
                            ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white"
                            : "bg-white/[0.04] text-[#6b6d85]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[9px] font-mono text-[#555770] tracking-wider">
                        {m.num} / MODE
                      </span>
                    </div>
                    <div
                      className={`relative text-xs sm:text-sm font-bold tracking-wide ${
                        active ? "text-white" : "text-[#a5a7c0]"
                      }`}
                    >
                      {m.label}
                    </div>
                    <div className="relative text-[11px] text-[#6b6d85] mt-1">
                      {m.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggles */}
          <div className="pt-5 border-t border-white/[0.06]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label
                htmlFor="web-grounding-toggle"
                className="flex items-center gap-3 cursor-pointer select-none group"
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
                  <div
                    className="w-11 h-6 rounded-full bg-white/[0.06] border border-white/[0.08] transition-all peer-checked:bg-gradient-to-r peer-checked:from-indigo-500 peer-checked:to-violet-600 peer-checked:border-indigo-400/50 relative"
                  >
                    <div
                      className="absolute top-[3px] left-[3px] h-[18px] w-[18px] rounded-full bg-white/95 shadow-md transition-transform duration-200 peer-checked:translate-x-5"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#c7c9dd] group-hover:text-white transition-colors">
                  <Globe className="h-4 w-4 text-cyan-400" />
                  <span>Live Web Grounding</span>
                  <span className="text-[10px] text-[#555770] font-mono hidden xs:inline">
                    (Google Search)
                  </span>
                </div>
              </label>

              <button
                type="button"
                id="toggle-advanced-btn"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-[0.18em] text-[#6b6d85] hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-400" />
                <span>{showAdvanced ? "Hide Constraints" : "Add Context"}</span>
                {showAdvanced ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
            </div>

            {showAdvanced && (
              <div className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] animate-fade-in-up">
                <label
                  htmlFor="focus-context-input"
                  className="block text-[10px] font-bold text-[#6b6d85] uppercase tracking-[0.2em] mb-2"
                >
                  Specific Context, Geography, or Constraints (Optional)
                </label>
                <input
                  id="focus-context-input"
                  type="text"
                  value={focusContext}
                  onChange={(e) => setFocusContext(e.target.value)}
                  disabled={isLoading}
                  placeholder="e.g. Focus on emerging African tech hubs, 2024-2026 horizon, latency limits"
                  className="w-full input-field px-3.5 py-2.5 text-sm"
                />
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            id="start-research-submit-btn"
            disabled={isLoading}
            className="btn-3d btn-primary w-full py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2.5"
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Synthesizing Intelligence Brief…</span>
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                <span>Start Research Mission</span>
                <Zap className="h-3.5 w-3.5 text-cyan-300" />
              </>
            )}
          </button>
        </form>

        {/* Quote */}
        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/[0.08] to-transparent border-l-2 border-indigo-500/60">
          <p className="text-[11px] sm:text-xs text-[#8b8da3] leading-relaxed italic">
            “Leveraging Gemini with domain decomposition to synthesize complex
            datasets into actionable strategic intelligence.”
          </p>
        </div>
      </div>

      <SampleQueries onSelectQuery={handleSelectSample} />
    </div>
  );
};
