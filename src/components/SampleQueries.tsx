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
    query: "Impact of multimodal AI foundation models on clinical decision support and healthcare diagnostics in sub-Saharan Africa",
    mode: "comprehensive",
  },
  {
    category: "Quantum & Security",
    query: "Post-quantum cryptography standards (NIST) and migration roadmaps for financial ledger security",
    mode: "technical",
  },
  {
    category: "Energy & Materials",
    query: "Solid-state battery electrolyte commercialization vs sodium-ion cells for stationary grid storage",
    mode: "technical",
  },
  {
    category: "Autonomous Systems",
    query: "Multi-agent autonomous systems in enterprise supply chains: orchestration protocols, safety guarantees, and ROI",
    mode: "executive",
  },
];

export const SampleQueries: React.FC<SampleQueriesProps> = ({ onSelectQuery }) => {
  return (
    <div className="w-full mt-6">
      <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-[#636370] mb-3">
        <Lightbulb className="h-3 w-3 text-[#6366F1]" />
        <span>Preconfigured Research Vectors</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {SAMPLE_QUERIES.map((sample, idx) => (
          <button
            key={idx}
            id={`sample-query-${idx}`}
            onClick={() => onSelectQuery(sample.query, sample.mode)}
            className="group flex flex-col items-start p-3.5 sm:p-4 bg-[#1A1A22] border border-[#2A2A30] hover:border-[#4F46E5] transition-all text-left cursor-pointer active:scale-[0.99] min-h-[44px]"
          >
            <div className="flex items-center justify-between w-full mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-widest text-[#6366F1] bg-[#111116] border border-[#2A2A30] px-2 py-0.5">
                {sample.category}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#636370] group-hover:text-[#4F46E5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </div>
            <p className="text-xs text-[#D1D1D1] font-medium group-hover:text-white line-clamp-2 leading-relaxed">
              {sample.query}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

