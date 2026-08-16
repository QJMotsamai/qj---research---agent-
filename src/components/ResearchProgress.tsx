import React, { useState, useEffect } from "react";
import {
  BrainCircuit,
  Search,
  GitBranch,
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";

interface ResearchProgressProps {
  topic: string;
  mode: string;
  enableWebGrounding: boolean;
  onCancel?: () => void;
}

interface Step {
  id: number;
  label: string;
  detail: string;
  icon: any;
}

const STEPS: Step[] = [
  {
    id: 1,
    label: "Decomposing Inquiry & Intent",
    detail: "Parsing domain terminology, hypothesis boundaries, and analytical scope…",
    icon: Search,
  },
  {
    id: 2,
    label: "Multi-Domain Knowledge Extraction",
    detail: "Synthesizing theoretical frameworks, empirical literature, and market dynamics…",
    icon: BrainCircuit,
  },
  {
    id: 3,
    label: "Opportunity & Risk Vector Modeling",
    detail: "Evaluating structural trade-offs, feasibility hurdles, and high-impact vectors…",
    icon: GitBranch,
  },
  {
    id: 4,
    label: "Strategic Recommendation Formulation",
    detail: "Structuring actionable next steps with prioritized timelines and rationales…",
    icon: CheckCircle2,
  },
  {
    id: 5,
    label: "Compiling Intelligence Brief",
    detail: "Formatting executive brief, citations verification, and uncertainty boundaries…",
    icon: FileText,
  },
];

export const ResearchProgress: React.FC<ResearchProgressProps> = ({
  topic,
  mode,
  enableWebGrounding,
  onCancel,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setElapsedSeconds((p) => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const progressPercent = Math.min(
    100,
    Math.round(((currentStepIndex + 1) / STEPS.length) * 100)
  );

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
      <div className="glass-card p-5 sm:p-7 md:p-9">
        {/* Banner */}
        <div className="flex flex-wrap items-center justify-between pb-5 border-b border-white/[0.06] gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-600/10 border border-indigo-500/30">
              <Sparkles className="h-5 w-5 text-indigo-300 animate-pulse" />
              <div className="absolute inset-0 rounded-xl bg-indigo-500/20 blur-xl -z-10" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
                Synthesis Engine Active
              </h3>
              <p className="text-[10px] sm:text-[11px] text-[#6b6d85] font-mono uppercase tracking-wider truncate">
                Mode: {mode.toUpperCase()} ·{" "}
                {enableWebGrounding ? "Grounded" : "Analytical Matrix"}
              </p>
            </div>
          </div>
          <div className="font-mono text-[11px] font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-lg">
            ⏱ {elapsedSeconds}s
          </div>
        </div>

        {/* Topic */}
        <div className="my-5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-indigo-400 block mb-1.5">
            Active Vector
          </span>
          <p className="text-sm text-[#c7c9dd] italic leading-relaxed line-clamp-2">
            “{topic}”
          </p>
        </div>

        {/* Progress bar */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-[11px] font-mono uppercase tracking-wider">
            <span className="text-[#8b8da3] truncate pr-2">
              {STEPS[currentStepIndex].label}
            </span>
            <span className="text-indigo-400 font-bold shrink-0">
              {progressPercent}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.04]">
            <div
              className="shimmer-bar h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-2.5">
          {STEPS.map((step, idx) => {
            const isDone = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const StepIcon = step.icon;

            return (
              <div
                key={step.id}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? "bg-indigo-500/[0.08] border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                    : isDone
                    ? "bg-white/[0.02] border-white/[0.06]"
                    : "bg-transparent border-white/[0.03] opacity-50"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isDone
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : isCurrent
                      ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30"
                      : "bg-white/[0.03] text-[#555770] border border-white/[0.05]"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <StepIcon className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold tracking-wide ${
                        isCurrent
                          ? "text-white"
                          : isDone
                          ? "text-[#c7c9dd]"
                          : "text-[#6b6d85]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} · {step.label}
                    </span>
                    {isCurrent && (
                      <span className="text-[8px] uppercase font-mono text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-1.5 py-0.5 rounded">
                        Active
                      </span>
                    )}
                    {isDone && (
                      <span className="text-[9px] font-mono text-emerald-400">✓ Done</span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#6b6d85] mt-0.5 line-clamp-1">
                    {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {onCancel && (
          <div className="mt-6 pt-5 border-t border-white/[0.06] text-center">
            <button
              onClick={onCancel}
              className="btn-3d btn-ghost text-[11px] font-bold uppercase tracking-[0.18em] px-6 py-2.5 rounded-lg"
            >
              Cancel &amp; Return
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
