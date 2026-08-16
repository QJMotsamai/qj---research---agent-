import React from "react";
import { Lightbulb, ArrowUpRight } from "lucide-react";

interface SampleQueriesProps {
  onSelectQuery: (query: string, mode: "comprehensive" | "executive" | "technical") => void;
}

interface SampleItem {
  category: string;
  query: string;
  mode: "comprehensive" | "executive" | "technical";
}

const SAMPLE_QUERIES: SampleItem[] = [
  {
    category: "AI & Medicine",
    query:
      "Impact of multimodal AI foundation models on clinical decision support and healthcare diagnostics in sub-Saharan Africa",
    mode: "comprehensive",
  },
  {
    category: "Quantum & Security",
    query:
      "Post-quantum cryptography standards (NIST) and migration roadmaps for financial ledger security",
    mode: "technical",
  },
  {
    category: "Energy & Materials",
    query:
      "Solid-state battery electrolyte commercialization vs sodium-ion cells for stationary grid storage",
    mode: "technical",
  },
  {
    category: "Autonomous Systems",
    query:
      "Multi-agent autonomous systems in enterprise supply chains: orchestration protocols, safety guarantees, and ROI",
    mode: "executive",
  },
];

const categoryColors: Record<string, string> = {
  "AI & Medicine": "from-cyan-500/20 to-teal-500/5 text-cyan-300 border-cyan-500/20",
  "Quantum & Security": "from-violet-500/20 to-fuchsia-500/5 text-violet-300 border-violet-500/20",
  "Energy & Materials": "from-amber-500/20 to-orange-500/5 text-amber-300 border-amber-500/20",
  "Autonomous Systems": "from-indigo-500/20 to-blue-500/5 text-indigo-300 border-indigo-500/20",
};

export const SampleQueries: React.FC<SampleQueriesProps> = ({ onSelectQuery }) => {
  return (
    <div className="w-full mt-8">
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6b6d85] mb-4">
        <Lightbulb className="h-3.5 w-3.5 text-indigo-400" />
        <span>Try a Research Vector</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SAMPLE_QUERIES.map((sample, idx) => (
          <button
            key={idx}
            id={`sample-query-${idx}`}
            onClick={() => onSelectQuery(sample.query, sample.mode)}
            className="tilt-card group relative flex flex-col items-start p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/40 hover:bg-white/[0.04] transition-all text-left cursor-pointer overflow-hidden"
          >
            {/* Hover glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-indigo-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative w-full flex items-center justify-between mb-2.5">
              <span
                className={`text-[9px] font-mono uppercase tracking-wider px-2 py-1 rounded-md border bg-gradient-to-br ${
                  categoryColors[sample.category] || categoryColors["Autonomous Systems"]
                }`}
              >
                {sample.category}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#555770] group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <p className="relative text-xs sm:text-[13px] text-[#b8bad0] font-medium group-hover:text-white leading-relaxed line-clamp-2">
              {sample.query}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
