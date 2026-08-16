![QJ Research Agent](assets/qj-logo-social.png)

# QJ Research Agent

<p align="center">
  <strong>«AI-powered research and intelligence assistant built with Generative AI.»</strong>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-6366f1?style=flat-square&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Gemini" src="https://img.shields.io/badge/Google_Gemini-8e75ff?style=flat-square&logo=googlegemini&logoColor=white" />
  <img alt="Status" src="https://img.shields.io/badge/status-prototype-22c55e?style=flat-square" />
</p>

QJ Research Agent is an experimental Generative AI application designed to help users investigate questions, synthesize information and produce structured research briefs with supporting sources.

The project is being developed by QJ Motsamai, a Generative AI Engineer & Creative AI Architect based in Bloemfontein, South Africa.

What It Does

The application allows a user to enter a research question and generates a structured research report containing:

- Executive Summary
- Key Findings
- Opportunities
- Challenges
- Recommendations
- Sources
- Limitations

The system is designed to combine Generative AI with information retrieval and structured synthesis rather than simply returning a conversational response.

Architecture

User
 │
 ▼
Research Interface
 │
 ▼
Research API
 │
 ▼
Server-side Gemini Integration
 │
 ▼
Information Retrieval / Research
 │
 ▼
Gemini
 │
 ▼
Structured Synthesis
 │
 ▼
Research Report + Sources

Technology

The project currently explores:

- Google Gemini API
- Generative AI
- AI research workflows
- Node.js
- Express
- JavaScript / TypeScript
- Web application development

Additional technologies and retrieval capabilities will be documented as the system evolves.

Security

API credentials are not hardcoded into the application.

The Gemini API credential is accessed server-side through an environment variable:

GEMINI_API_KEY

The browser communicates with the application's backend rather than receiving the Gemini API credential directly.

Environment files are excluded from version control.

Never commit API keys, tokens or other secrets to this repository.

Project Status

🟢 Working prototype

The current version demonstrates the core research workflow and Gemini integration.

Future development will explore:

- improved source verification
- stronger retrieval and citation handling
- research history
- report export
- multi-step agentic workflows
- evaluation and reliability testing
- more advanced tool use

Creator

QJ Motsamai

Generative AI Engineer & Creative AI Architect

Based in Bloemfontein, South Africa 🇿🇦

QJ focuses on Generative AI, AI agents, creative AI, intelligent automation and responsible AI.

Connect

- LinkedIn: https://www.linkedin.com/in/qj-motsamai-955596421
- GitHub: https://github.com/QJMotsamai
- Hugging Face: https://huggingface.co/QJMotsamai
- YouTube: https://youtube.com/@qjmotsamai
- Medium: https://medium.com/@motsamai.socials

---

Vision

Building practical AI systems from South Africa for an AI-powered future. 🇿🇦🌍

---

This project is actively being developed and documented as part of QJ Motsamai's exploration of Generative AI Engineering and Creative AI Architecture.

---

## Architecture

![QJ Research Agent Architecture](architecture/qj-research-agent-architecture.png)
