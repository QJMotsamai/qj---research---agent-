import React, { useState, useEffect } from "react";
import { Sparkles, BrainCircuit, Search, GitBranch, CheckCircle2, FileText } from "lucide-react";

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
    label: "01 // Decomposing Inquiry & Intent",
    detail: "Parsing domain terminology, hypothesis boundaries, and analytical scope...",
    icon: Search,
  },
  {
    id: 2,
    label: "02 // Multi-Domain Knowledge Extraction",
    detail: "Synthesizing theoretical frameworks, empirical literature, and market dynamics...",
    icon: BrainCircuit,
  },
  {
    id: 3,
    label: "03 // Opportunity & Risk Vector Modeling",
    detail: "Evaluating structural trade-offs, feasibility hurdles, and high-impact vectors...",
    icon: GitBranch,
  },
  {
    id: 4,
    label: "04 // Strategic Recommendation Formulation",
    detail: "Structuring actionable next steps with prioritized timelines and rationales...",
    icon: CheckCircle2,
  },
  {
    id: 5,
    label: "05 // Compiling Structured Intelligence Brief",
    detail: "Formatting executive brief, citations verification, and uncertainty boundaries...",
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
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 3200);

    return () => clearInterval(stepInterval);
  }, []);

  const progressPercent = Math.min(100, Math.round(((currentStepIndex + 1) / STEPS.length) * 100));

  return (
    <div className="w-full max-w-3xl mx-auto my-4 sm:my-6 p-4 sm:p-6 md:p-8 bg-[#111116] border border-[#2A2A30]">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between pb-3.5 sm:pb-5 border-b border-[#2A2A30] gap-2">
        <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center bg-[#1A1A22] border border-[#2A2A30] text-[#6366F1]">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 animate-pulse" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white truncate">
              Synthesis Engine Active
            </h3>
            <p className="text-[9px] sm:text-[10px] text-[#8A8A99] font-mono uppercase truncate">
              Mode: {mode.toUpperCase()} {enableWebGrounding ? "· Grounded" : "· Analytical Matrix"}
            </p>
          </div>
        </div>
        <div className="text-right ml-auto">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#8A8A99] bg-[#1A1A22] border border-[#2A2A30] px-2.5 sm:px-3 py-1">
            TIMER: {elapsedSeconds}s
          </span>
        </div>
      </div>

      {/* Investigated Topic */}
      <div className="my-3.5 sm:my-5 p-3.5 sm:p-4 bg-[#1A1A22] border border-[#2A2A30]">
        <span className="text-[9px] font-bold uppercase tracking-widest text-[#636370] block mb-1">
          Active Vector
        </span>
        <p className="text-xs sm:text-sm font-medium text-[#D1D1D1] italic line-clamp-2 leading-relaxed">
          "{topic}"
        </p>
      </div>

      {/* Animated Progress Bar */}
      <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
        <div className="flex justify-between text-[10px] sm:text-[11px] font-mono uppercase text-[#8A8A99]">
          <span className="truncate pr-2">{STEPS[currentStepIndex].label}</span>
          <span className="text-[#6366F1] font-bold shrink-0">{progressPercent}%</span>
        </div>
        <div className="w-full bg-[#1A1A22] border border-[#2A2A30] h-2 overflow-hidden">
          <div
            className="bg-[#4F46E5] h-full transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Step pipeline list */}
      <div className="space-y-2 sm:space-y-2.5">
        {STEPS.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          const StepIcon = step.icon;

          return (
            <div
              key={step.id}
              className={`flex items-start space-x-2.5 sm:space-x-3 p-2.5 sm:p-3 border transition-all ${
                isCurrent
                  ? "bg-[#1A1A22] border-[#4F46E5] text-white"
                  : isDone
                  ? "bg-[#111116] border-[#2A2A30] text-[#D1D1D1]"
                  : "bg-[#0F0F12] border-[#1A1A22] text-[#4A4A55] opacity-50"
              }`}
            >
              <div
                className={`flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center text-xs font-semibold mt-0.5 sm:mt-0 ${
                  isDone
                    ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                    : isCurrent
                    ? "bg-[#4F46E5] text-white border border-[#6366F1]"
                    : "bg-[#1A1A22] text-[#636370] border border-[#2A2A30]"
                }`}
              >
                {isDone ? <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> : <StepIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-between gap-1">
                  <span className="truncate">{step.label}</span>
                  {isCurrent && (
                    <span className="text-[8px] sm:text-[9px] uppercase font-mono text-[#6366F1] bg-[#111116] border border-[#4F46E5] px-1 sm:px-1.5 py-0.2 shrink-0">
                      Active
                    </span>
                  )}
                  {isDone && (
                    <span className="text-[8px] sm:text-[9px] font-mono text-emerald-400 shrink-0">Done</span>
                  )}
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#8A8A99] mt-0.5 line-clamp-1 sm:truncate">
                  {step.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional Cancel */}
      {onCancel && (
        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#2A2A30] text-center">
          <button
            onClick={onCancel}
            className="text-[10px] font-bold uppercase tracking-widest text-[#636370] hover:text-[#D1D1D1] transition-colors cursor-pointer py-2 min-h-[40px]"
          >
            Cancel and Return to Vector Formulation
          </button>
        </div>
      )}
    </div>
  );
};

