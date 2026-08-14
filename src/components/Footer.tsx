import React from "react";
import { Github, Linkedin, ExternalLink } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[#2A2A30] bg-[#0A0A0F] py-4 sm:py-5 px-3 sm:px-6 lg:px-8 mt-auto">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
        {/* Creator Attribution */}
        <div className="text-[10px] sm:text-[11px] text-[#636370] leading-relaxed">
          Built by{" "}
          <span className="text-[#8A8A99] font-medium">QJ Motsamai</span> —
          Generative AI Engineer &amp; Creative AI Architect · South Africa 🇿🇦
        </div>

        {/* Social and Profile Links */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6">
          <a
            id="footer-github-link"
            href="https://github.com/QJMotsamai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-[10px] text-[#636370] hover:text-[#4F46E5] uppercase tracking-widest font-bold transition-colors py-1 min-h-[32px]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            id="footer-linkedin-link"
            href="https://www.linkedin.com/in/qj-motsamai-955596421"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-[10px] text-[#636370] hover:text-[#4F46E5] uppercase tracking-widest font-bold transition-colors py-1 min-h-[32px]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            id="footer-huggingface-link"
            href="https://huggingface.co/QJMotsamai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-[10px] text-[#636370] hover:text-[#4F46E5] uppercase tracking-widest font-bold transition-colors py-1 min-h-[32px]"
          >
            <span className="text-xs leading-none" role="img" aria-label="Hugging Face">🤗</span>
            <span>Hugging Face</span>
            <ExternalLink className="h-2.5 w-2.5 opacity-60" />
          </a>
        </div>
      </div>
    </footer>
  );
};

