import React from "react";
import { Github, Linkedin, ExternalLink, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full no-print mt-auto border-t border-white/5">
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(6, 6, 14, 0.6)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="text-[11px] text-[#6b6d85] leading-relaxed flex items-center gap-1.5 flex-wrap justify-center">
          <span>Built with</span>
          <Heart className="h-3 w-3 text-rose-400 fill-rose-400/30" />
          <span>by</span>
          <span className="text-[#a5a7c0] font-semibold">QJ Motsamai</span>
          <span className="hidden sm:inline">·</span>
          <span className="text-[#555770]">Generative AI Engineer · South Africa 🇿🇦</span>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
          <a
            id="footer-github-link"
            href="https://github.com/QJMotsamai"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d btn-ghost flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold tracking-wider uppercase min-h-[34px]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            id="footer-linkedin-link"
            href="https://www.linkedin.com/in/qj-motsamai-955596421"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d btn-ghost flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold tracking-wider uppercase min-h-[34px]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            id="footer-huggingface-link"
            href="https://huggingface.co/QJMotsamai"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d btn-ghost flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold tracking-wider uppercase min-h-[34px]"
          >
            <span className="text-sm leading-none" role="img" aria-label="Hugging Face">🤗</span>
            <span>Hugging Face</span>
            <ExternalLink className="h-2.5 w-2.5 opacity-60" />
          </a>
        </div>
      </div>
    </footer>
  );
};
