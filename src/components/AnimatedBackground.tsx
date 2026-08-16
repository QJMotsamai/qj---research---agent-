import React, { useMemo } from "react";

/**
 * Animated 3D background:
 *  - Deep radial gradient base
 *  - Floating geometric shapes (CSS 3D transforms)
 *  - Neural-network grid (SVG) with pulsing nodes
 *  - Subtle noise / vignette
 *
 * Purely decorative — pointer-events disabled.
 */
export const AnimatedBackground: React.FC = () => {
  // Pre-compute random node positions so they don't re-render
  const nodes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        r: 1 + Math.random() * 2.2,
        delay: Math.random() * 5,
        dur: 3 + Math.random() * 4,
      })),
    []
  );

  // Connect nearby nodes with lines
  const links = useMemo(() => {
    const out: { x1: number; y1: number; x2: number; y2: number; o: number }[] =
      [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 22) {
          out.push({
            x1: nodes[i].x,
            y1: nodes[i].y,
            x2: nodes[j].x,
            y2: nodes[j].y,
            o: Math.max(0.05, 0.35 - dist / 80),
          });
        }
      }
    }
    return out;
  }, [nodes]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    >
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(79,70,229,0.25) 0%, rgba(6,6,12,0) 60%)," +
            "radial-gradient(ellipse 60% 50% at 85% 80%, rgba(124,58,237,0.15) 0%, rgba(6,6,12,0) 55%)," +
            "radial-gradient(ellipse 50% 40% at 10% 70%, rgba(34,211,238,0.08) 0%, rgba(6,6,12,0) 50%)," +
            "linear-gradient(180deg, #06060c 0%, #0a0a14 50%, #06060c 100%)",
        }}
      />

      {/* Neural grid SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="linkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {links.map((l, i) => (
          <line
            key={`l-${i}`}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="url(#linkGrad)"
            strokeWidth="0.12"
            opacity={l.o}
            strokeDasharray="0.6 0.6"
            style={{ animation: "dashFlow 6s linear infinite" }}
          />
        ))}

        {nodes.map((n) => (
          <circle
            key={`n-${n.id}`}
            cx={n.x}
            cy={n.y}
            r={n.r * 0.18}
            fill="#818cf8"
            style={{
              animation: `nodePulse ${n.dur}s ease-in-out ${n.delay}s infinite`,
            }}
          />
        ))}
      </svg>

      {/* Floating 3D shapes */}
      <div
        className="absolute"
        style={{
          top: "12%",
          left: "8%",
          width: 120,
          height: 120,
          perspective: "600px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            animation: "floatSlow 14s ease-in-out infinite",
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              margin: "20px auto",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(124,58,237,0.04))",
              transform: "rotateX(55deg) rotateZ(45deg)",
              boxShadow: "0 0 40px rgba(99,102,241,0.15)",
            }}
          />
        </div>
      </div>

      <div
        className="absolute"
        style={{
          top: "55%",
          right: "6%",
          width: 160,
          height: 160,
          perspective: "800px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            animation: "floatMedium 18s ease-in-out infinite",
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              margin: "30px auto",
              border: "1px solid rgba(34,211,238,0.2)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(34,211,238,0.08), transparent 70%)",
              transform: "rotateY(20deg) rotateX(60deg)",
            }}
          />
        </div>
      </div>

      <div
        className="absolute"
        style={{
          bottom: "10%",
          left: "18%",
          width: 90,
          height: 90,
          perspective: "500px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            animation: "floatSlow 16s ease-in-out infinite reverse",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              margin: "15px auto",
              border: "1px solid rgba(167,139,250,0.25)",
              transform: "rotate(45deg) rotateX(40deg)",
              background:
                "linear-gradient(135deg, rgba(167,139,250,0.1), transparent)",
            }}
          />
        </div>
      </div>

      {/* Grid floor (subtle perspective lines) */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.25) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 80%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 80%)",
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "bottom center",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
};
