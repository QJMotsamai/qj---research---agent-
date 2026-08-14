QJ Research Agent Architecture

Overview

QJ Research Agent is a Generative AI research application designed to transform natural-language research questions into structured research reports.

The system separates the user interface from the server-side AI integration so that sensitive credentials remain outside the browser.

High-Level Architecture

                    ┌─────────────────────┐
                    │        USER         │
                    │ Research Question   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   WEB INTERFACE     │
                    │  Research Request   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   /api/research    │
                    │   Backend Route     │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ RESEARCH / RETRIEVAL│
                    │      LAYER          │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    GEMINI MODEL     │
                    │ Analysis + Synthesis│
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ STRUCTURED REPORT   │
                    │                     │
                    │ Summary             │
                    │ Findings            │
                    │ Opportunities       │
                    │ Challenges          │
                    │ Recommendations     │
                    │ Sources             │
                    │ Limitations         │
                    └─────────────────────┘

Security Model

The Gemini API credential is handled exclusively on the server.

The browser communicates with the backend research endpoint and does not receive the API credential.

The application accesses the credential through an environment variable at runtime:

GEMINI_API_KEY

Environment files are excluded from source control.

This architecture reduces the risk of accidentally exposing the Gemini credential in browser code or the public repository.

Research Flow

1. User Input

The user enters a natural-language research question.

2. Backend Request

The browser sends the research request to the application's backend endpoint.

3. Research

The backend performs the configured research/information retrieval process.

4. AI Processing

Relevant information is passed to Gemini for analysis and synthesis.

5. Structured Generation

The application asks the model to produce a structured research report.

6. Presentation

The resulting report is returned to the browser and displayed to the user.

Current Capabilities

The prototype currently focuses on:

- Generative AI research
- structured research reports
- source presentation
- Gemini integration
- server-side API security
- responsive web interaction

Current Limitations

This is an evolving prototype.

Research quality depends on the availability and quality of retrieved information and the capabilities of the underlying AI model.

Generated information should be independently verified before being used for high-stakes decisions.

Future Architecture

Future versions may introduce:

- stronger source verification
- multi-step agentic planning
- specialized research tools
- persistent research sessions
- report export
- evaluation pipelines
- citation verification
- human-in-the-loop review
- observability and logging
- model routing

Author

QJ Motsamai

Generative AI Engineer & Creative AI Architect

Bloemfontein, South Africa 🇿🇦
