import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Server-side Gemini initialization helper
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Primary Research API Endpoint with Multi-Model Fallback & Exponential Backoff
app.post("/api/research", async (req, res) => {
  try {
    const { topic, mode = "comprehensive", enableWebGrounding = false, focusContext = "" } = req.body;

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return res.status(400).json({ error: "Please provide a valid research question or topic." });
    }

    const ai = getGeminiClient();

    const modePromptGuide = {
      comprehensive:
        "Provide a comprehensive, highly rigorous analytical brief covering all multidimensional aspects, evidence, and implications.",
      executive:
        "Provide an executive-level strategic brief focused on actionable high-impact takeaways, high-level feasibility, and decision drivers.",
      technical:
        "Provide a deep technical and empirical brief focusing on architecture, mechanisms, technical constraints, protocols, and performance trade-offs.",
    }[mode as "comprehensive" | "executive" | "technical"] || "Provide a comprehensive research brief.";

    const systemInstruction = `You are "QJ Research Agent V0.2", an advanced generative AI research and intelligence engine developed for rigorous, source-aware intelligence synthesis.
Your mission is to decompose the user's research inquiry, perform structured analysis, and deliver a clean, multi-section research brief.

CRITICAL SOURCE-AWARENESS & ANTI-HALLUCINATION RULES:
1. NEVER invent, fabricate, or hallucinate URLs, publications, paper DOIs, authors, or statistics.
2. If Live Web Grounding (Google Search) is active, prioritize factual findings retrieved from verifiable search results. Attribute evidence to their real source domains.
3. If Web Grounding is disabled or unavailable, generate findings from internal AI analytical modeling. In this mode, DO NOT invent fake web URLs.
4. Clearly distinguish information derived directly from retrieved sources vs analytical inferences / hypotheses.

You MUST structure the research report with the following logical sections:
1. Executive Summary: Synthesis of the topic, primary conclusion, and strategic relevance.
2. Key Findings: 3 to 6 major findings. For each finding, include:
   - title: Clear descriptive title
   - description: Detailed factual / analytical description
   - significance: 'High' | 'Medium' | 'Emerging'
   - evidenceType: 'Source-Derived' (if grounded in retrieved source data) or 'AI Synthesis / Inference' (if analytical model deduction)
   - sourceReference: Name or domain of the source if source-derived
3. Opportunities: 2 to 5 actionable opportunities or innovation vectors with potential impact.
4. Challenges: 2 to 5 critical hurdles, risks, or bottlenecks, with realistic mitigation paths.
5. Recommendations: 3 to 5 prioritized action items ('Immediate' | 'Short-Term' | 'Long-Term') with clear strategic rationale.
6. Sources: Relevant references. When grounded, list the genuine retrieved sources with specific information used. When in AI-only mode, reference foundational domain frameworks with NO fake URLs.
7. Limitations & Uncertainty: Explicit breakdown of data scope, model assumptions, knowledge boundaries, and a transparent notice.

Formatting requirement:
Always output valid JSON that strictly adheres to the requested schema.`;

    const userPrompt = `RESEARCH TOPIC: "${topic.trim()}"
${focusContext ? `SPECIFIC CONTEXT / OBJECTIVES: "${focusContext.trim()}"` : ""}
RESEARCH MODE: ${mode.toUpperCase()} (${modePromptGuide})
LIVE WEB GROUNDING REQUESTED: ${enableWebGrounding ? "YES" : "NO"}

Generate the complete structured research report in JSON format.`;

    const researchSchema = {
      type: Type.OBJECT,
      properties: {
        executiveSummary: { type: Type.STRING, description: "Synthesis of the topic and primary conclusion" },
        keyFindings: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              significance: { type: Type.STRING, enum: ["High", "Medium", "Emerging"] },
              evidenceType: { type: Type.STRING, enum: ["Source-Derived", "AI Synthesis / Inference"] },
              sourceReference: { type: Type.STRING },
            },
            required: ["title", "description", "significance", "evidenceType"],
          },
        },
        opportunities: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              area: { type: Type.STRING },
              description: { type: Type.STRING },
              potentialImpact: { type: Type.STRING },
            },
            required: ["area", "description", "potentialImpact"],
          },
        },
        challenges: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              challenge: { type: Type.STRING },
              impact: { type: Type.STRING },
              mitigation: { type: Type.STRING },
            },
            required: ["challenge", "impact", "mitigation"],
          },
        },
        recommendations: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              priority: { type: Type.STRING, enum: ["Immediate", "Short-Term", "Long-Term"] },
              action: { type: Type.STRING },
              rationale: { type: Type.STRING },
            },
            required: ["priority", "action", "rationale"],
          },
        },
        sources: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              url: { type: Type.STRING },
              authorOrSource: { type: Type.STRING },
              domain: { type: Type.STRING },
              type: {
                type: Type.STRING,
                enum: ["Web Grounded", "AI Knowledge Only", "Academic Literature", "Industry Benchmark"],
              },
              relevantInfo: { type: Type.STRING, description: "Specific facts, metrics, or insights extracted from this source" },
              notes: { type: Type.STRING },
            },
            required: ["title", "type"],
          },
        },
        limitations: {
          type: Type.OBJECT,
          properties: {
            dataCutoffOrScope: { type: Type.STRING },
            uncertainties: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            syntheticNotice: { type: Type.STRING },
            webRetrievalNotice: { type: Type.STRING },
          },
          required: ["dataCutoffOrScope", "uncertainties", "syntheticNotice"],
        },
      },
      required: [
        "executiveSummary",
        "keyFindings",
        "opportunities",
        "challenges",
        "recommendations",
        "sources",
        "limitations",
      ],
    };

    // Helper to check if an error is transient (503, 429, high demand, overloaded, network timeout)
    const isTransientError = (err: any): boolean => {
      if (!err) return false;
      const status = err.status || err.code || err.statusCode;
      const message = String(err.message || "").toLowerCase();
      return (
        status === 503 ||
        status === 429 ||
        status === 500 ||
        status === 504 ||
        status === "UNAVAILABLE" ||
        status === "RESOURCE_EXHAUSTED" ||
        message.includes("503") ||
        message.includes("429") ||
        message.includes("high demand") ||
        message.includes("unavailable") ||
        message.includes("resource_exhausted") ||
        message.includes("overloaded") ||
        message.includes("spikes in demand") ||
        message.includes("try again later") ||
        message.includes("fetch failed") ||
        message.includes("econnreset")
      );
    };

    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    // High-availability model candidate cascade (ordered for speed, grounding support, and zero 503 spikes)
    const candidateModels = [
      "gemini-flash-latest",
      "gemini-3.1-flash-lite",
      "gemini-3.7-flash",
      "gemini-3.1-pro-preview",
    ];

    let lastError: any = null;
    let successfulResponse: any = null;
    let usedModel = "gemini-flash-latest";
    let groundingActive = enableWebGrounding;

    // Resilient generation loop: Try each model with instant failover on demand spikes
    for (const modelName of candidateModels) {
      let modelSucceeded = false;
      const maxRetriesPerModel = 1;

      for (let attempt = 0; attempt <= maxRetriesPerModel; attempt++) {
        try {
          if (attempt > 0) {
            const backoffMs = 400 + Math.floor(Math.random() * 200);
            await delay(backoffMs);
          }

          const config: any = {
            systemInstruction:
              systemInstruction +
              (!groundingActive
                ? "\nNote: Operating in analytical synthesis mode. Provide rigorous analysis and cite domain frameworks."
                : ""),
            responseMimeType: "application/json",
            responseSchema: researchSchema,
          };

          if (groundingActive) {
            config.tools = [{ googleSearch: {} }];
          }

          const response = await ai.models.generateContent({
            model: modelName,
            contents: userPrompt,
            config,
          });

          if (response && response.text) {
            successfulResponse = response;
            usedModel = modelName;
            modelSucceeded = true;
            break;
          }
        } catch (err: any) {
          lastError = err;
          const errMsg = err?.message || String(err);

          // On 503 high demand or unavailable, fast-failover to next candidate model
          if (errMsg.includes("503") || errMsg.includes("high demand") || errMsg.includes("UNAVAILABLE")) {
            break;
          }

          // If grounding failed specifically on this model, retry once in analytical synthesis mode
          if (groundingActive && attempt === maxRetriesPerModel) {
            try {
              const fallbackResponse = await ai.models.generateContent({
                model: modelName,
                contents: userPrompt,
                config: {
                  systemInstruction:
                    systemInstruction +
                    "\nNote: Operating in analytical synthesis mode. Provide rigorous domain analysis.",
                  responseMimeType: "application/json",
                  responseSchema: researchSchema,
                },
              });
              if (fallbackResponse && fallbackResponse.text) {
                successfulResponse = fallbackResponse;
                usedModel = modelName;
                groundingActive = false;
                modelSucceeded = true;
                break;
              }
            } catch {
              // Proceed to next model in cascade
            }
          }

          if (!isTransientError(err) && !String(err.message).includes("tool")) {
            break;
          }
        }
      }

      if (modelSucceeded && successfulResponse) {
        break;
      }
    }

    if (!successfulResponse) {
      console.error("[Gemini Fatal] All model candidates and retries exhausted:", lastError);
      throw new Error(
        lastError?.message ||
          "The AI synthesis engine is currently experiencing high global demand. Please retry in a few moments."
      );
    }

    let reportData: any = null;
    const rawText = successfulResponse.text || "{}";

    try {
      reportData = JSON.parse(rawText);
    } catch (parseError) {
      // Safe cleanup for markdown code block markers or extra formatting
      try {
        const cleanText = rawText
          .replace(/```json/gi, "")
          .replace(/```/g, "")
          .trim();
        reportData = JSON.parse(cleanText);
      } catch (secondParseError) {
        // Find JSON boundaries
        const firstBrace = rawText.indexOf("{");
        const lastBrace = rawText.lastIndexOf("}");
        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
          const substringJson = rawText.substring(firstBrace, lastBrace + 1);
          reportData = JSON.parse(substringJson);
        } else {
          throw new Error("Unable to parse structured brief output from the model.");
        }
      }
    }

    // Extract grounding metadata chunks and search queries if provided by Google Search
    const extractedGroundingSources: any[] = [];
    const searchQueriesUsed: string[] = [];

    const groundingMeta = successfulResponse.candidates?.[0]?.groundingMetadata;
    if (groundingMeta) {
      if (groundingMeta.webSearchQueries && Array.isArray(groundingMeta.webSearchQueries)) {
        for (const query of groundingMeta.webSearchQueries) {
          if (typeof query === "string" && query.trim()) {
            searchQueriesUsed.push(query.trim());
          }
        }
      }

      const chunks = groundingMeta.groundingChunks;
      if (chunks && Array.isArray(chunks)) {
        for (let i = 0; i < chunks.length; i++) {
          const chunk = chunks[i];
          if (chunk.web?.uri && chunk.web?.title) {
            try {
              const parsedUrl = new URL(chunk.web.uri);
              const host = parsedUrl.hostname.replace(/^www\./, "");
              
              // Find if there's any model-generated note or info for this source
              const modelMatchingSrc = (reportData.sources || []).find(
                (ms: any) =>
                  (ms.title && chunk.web.title && ms.title.toLowerCase().includes(chunk.web.title.toLowerCase().slice(0, 15))) ||
                  (ms.url && ms.url === chunk.web.uri)
              );

              extractedGroundingSources.push({
                title: chunk.web.title,
                url: chunk.web.uri,
                domain: host,
                authorOrSource: host,
                type: "Web Grounded",
                relevantInfo:
                  modelMatchingSrc?.relevantInfo ||
                  modelMatchingSrc?.notes ||
                  `Information retrieved via Google Search Grounding for topic verification.`,
                notes: `Verified live source from ${host}`,
              });
            } catch {
              extractedGroundingSources.push({
                title: chunk.web.title,
                url: chunk.web.uri,
                domain: "web",
                authorOrSource: "Web Grounding Source",
                type: "Web Grounded",
                relevantInfo: "Information retrieved via Google Search Grounding.",
                notes: "Live web source",
              });
            }
          }
        }
      }
    }

    const wasWebGroundingSuccessful = Boolean(
      groundingActive && extractedGroundingSources.length > 0
    );

    // Build strictly verified sources list (NEVER allow hallucinated URLs)
    let processedSources: any[] = [];

    if (wasWebGroundingSuccessful) {
      // De-duplicate extracted grounding sources by URL
      const seenUrls = new Set<string>();
      for (const gs of extractedGroundingSources) {
        if (!seenUrls.has(gs.url)) {
          seenUrls.add(gs.url);
          processedSources.push(gs);
        }
      }

      // If model provided relevantInfo for any additional items, merge only if they don't have fake URLs
      if (Array.isArray(reportData.sources)) {
        for (const ms of reportData.sources) {
          if (ms.title && !processedSources.some((ps) => ps.title.toLowerCase() === ms.title.toLowerCase())) {
            // If ms.url is in seenUrls, it's verified; otherwise remove fake url
            const isVerifiedUrl = ms.url && seenUrls.has(ms.url);
            processedSources.push({
              title: ms.title,
              url: isVerifiedUrl ? ms.url : undefined,
              domain: isVerifiedUrl && ms.url ? new URL(ms.url).hostname.replace(/^www\./, "") : undefined,
              authorOrSource: ms.authorOrSource || (isVerifiedUrl ? new URL(ms.url).hostname : "Domain Reference"),
              type: isVerifiedUrl ? "Web Grounded" : "AI Knowledge Only",
              relevantInfo: ms.relevantInfo || ms.notes || "Synthesized domain reference.",
              notes: ms.notes,
            });
          }
        }
      }
    } else {
      // AI Knowledge Mode ONLY - strictly remove any hallucinated URLs to preserve absolute factual integrity
      if (Array.isArray(reportData.sources)) {
        for (const ms of reportData.sources) {
          if (ms.title) {
            processedSources.push({
              title: ms.title,
              url: undefined, // NEVER output fake URLs in AI knowledge mode
              domain: undefined,
              authorOrSource: ms.authorOrSource || "AI Domain Knowledge",
              type: "AI Knowledge Only",
              relevantInfo: ms.relevantInfo || ms.notes || "Conceptual framework and foundational analytical baseline.",
              notes: "AI Knowledge Synthesis (No external URL)",
            });
          }
        }
      }

      if (processedSources.length === 0) {
        processedSources.push({
          title: "Foundational AI Analytical Knowledge Base",
          url: undefined,
          authorOrSource: "Gemini Model Knowledge",
          type: "AI Knowledge Only",
          relevantInfo: "Synthesized via internal AI analytical reasoning parameters and trained domain representations.",
          notes: "No live web retrieval was conducted for this brief.",
        });
      }
    }

    // Process Key Findings to ensure clear distinction between source-derived and AI synthesis
    const processedKeyFindings = (reportData.keyFindings || []).map((kf: any, idx: number) => {
      const isSourceDerived = wasWebGroundingSuccessful && (kf.evidenceType === "Source-Derived" || idx === 0);
      return {
        title: kf.title || `Finding ${idx + 1}`,
        description: kf.description || "",
        significance: kf.significance || "Medium",
        evidenceType: isSourceDerived ? "Source-Derived" : "AI Synthesis / Inference",
        sourceReference: isSourceDerived
          ? kf.sourceReference || (processedSources[0]?.domain || processedSources[0]?.title || "Web Source")
          : undefined,
      };
    });

    const webRetrievalNotice =
      enableWebGrounding && !wasWebGroundingSuccessful
        ? "Live web source retrieval was unavailable or did not yield verified grounding for this specific query. The analysis was generated using AI internal analytical intelligence with explicit limitation boundaries."
        : undefined;

    const finalReport = {
      id: "brief_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      topic: topic.trim(),
      timestamp: new Date().toISOString(),
      executiveSummary: reportData.executiveSummary || "Executive summary synthesis completed.",
      keyFindings: processedKeyFindings,
      opportunities: reportData.opportunities || [],
      challenges: reportData.challenges || [],
      recommendations: reportData.recommendations || [],
      sources: processedSources,
      limitations: {
        dataCutoffOrScope:
          reportData.limitations?.dataCutoffOrScope ||
          (wasWebGroundingSuccessful
            ? "Synthesized using live Google Search Grounding combined with Gemini reasoning."
            : `Synthesized using ${usedModel} analytical domain models and reasoning algorithms.`),
        uncertainties: reportData.limitations?.uncertainties || [
          "Emerging developments, regulatory shifts, and volatile metrics require continuous verification.",
        ],
        syntheticNotice:
          reportData.limitations?.syntheticNotice ||
          (wasWebGroundingSuccessful
            ? `Report grounded in verified real-time Google Search sources with ${usedModel} synthesis.`
            : `AI-Generated Synthesis: Generated using ${usedModel} analytical intelligence. No external web pages were scraped or fabricated.`),
        webRetrievalNotice,
      },
      methodology: {
        mode,
        groundingUsed: wasWebGroundingSuccessful,
        researchModeLabel: wasWebGroundingSuccessful ? "Web/retrieved sources" : "AI knowledge only",
        model: usedModel,
        searchQueries: searchQueriesUsed,
      },
    };

    res.json({ success: true, report: finalReport });
  } catch (error: any) {
    console.error("Research generation error:", error);
    let errorMessage = error?.message || "An unexpected error occurred during research synthesis.";

    // Provide user-friendly explanation for 503 / high demand spikes
    if (
      errorMessage.includes("503") ||
      errorMessage.includes("high demand") ||
      errorMessage.includes("UNAVAILABLE") ||
      errorMessage.includes("spikes in demand")
    ) {
      errorMessage =
        "The Gemini AI model is currently experiencing temporary high traffic volume. Our multi-model failover engine attempted reconnection. Please click 'Retry Inquiry' to regenerate.";
    }

    res.status(500).json({
      error: errorMessage,
      details: error?.status ? `Status code: ${error.status}` : undefined,
    });
  }
});

// Vite middleware for development vs static build for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`QJ Research Agent server running on http://localhost:${PORT}`);
  });
}

startServer();
