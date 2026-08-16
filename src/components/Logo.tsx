import React from "react";

interface LogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

/**
 * QJ Research Agent — 3D-style animated logo.
 * A faceted hexagonal crystal with an internal neural "QJ" mark,
 * glow rings, and orbiting nodes.
 */
export const Logo: React.FC<LogoProps> = ({
  size = 40,
  animated = true,
  className = "",
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-label="QJ Research Agent logo"
    >
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full blur-md"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.45) 0%, rgba(124,58,237,0.15) 50%, transparent 70%)",
          animation: animated ? "pulseGlow 3s ease-in-out infinite" : undefined,
        }}
      />

      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "relative", zIndex: 1 }}
      >
        <defs>
          <linearGradient id="qjHexGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="qjHexGrad2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="qjFaceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0c0c16" stopOpacity="0.95" />
          </linearGradient>
          <radialGradient id="qjCore" cx="0.5" cy="0.4" r="0.6">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="60%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#312e81" />
          </radialGradient>
          <filter id="qjGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rotating outer ring */}
        <g
          style={{
            transformOrigin: "50px 50px",
            animation: animated ? "spin3d 18s linear infinite" : undefined,
          }}
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="url(#qjHexGrad)"
            strokeWidth="0.6"
            strokeDasharray="3 5"
            opacity="0.5"
          />
          {/* Orbiting nodes */}
          <circle cx="50" cy="6" r="2.2" fill="#818cf8" filter="url(#qjGlow)" />
          <circle cx="94" cy="50" r="1.6" fill="#22d3ee" filter="url(#qjGlow)" opacity="0.8" />
          <circle cx="50" cy="94" r="1.8" fill="#a78bfa" filter="url(#qjGlow)" opacity="0.7" />
          <circle cx="6" cy="50" r="1.4" fill="#6366f1" filter="url(#qjGlow)" opacity="0.6" />
        </g>

        {/* Hexagon crystal — back face (3D offset) */}
        <polygon
          points="50,8 86,28 86,72 50,92 14,72 14,28"
          fill="url(#qjHexGrad2)"
          stroke="#6366f1"
          strokeWidth="0.8"
          opacity="0.5"
          transform="translate(2,-2)"
        />

        {/* Hexagon crystal — main face */}
        <polygon
          points="50,10 84,29 84,71 50,90 16,71 16,29"
          fill="url(#qjFaceGrad)"
          stroke="url(#qjHexGrad)"
          strokeWidth="1.5"
        />

        {/* Inner facet lines for 3D feel */}
        <polyline
          points="50,10 50,50 16,29"
          fill="none"
          stroke="#818cf8"
          strokeWidth="0.5"
          opacity="0.35"
        />
        <polyline
          points="50,10 84,29 50,50"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="0.5"
          opacity="0.25"
        />
        <polyline
          points="16,71 50,50 84,71"
          fill="none"
          stroke="#6366f1"
          strokeWidth="0.5"
          opacity="0.3"
        />
        <line x1="50" y1="50" x2="50" y2="90" stroke="#818cf8" strokeWidth="0.5" opacity="0.2" />

        {/* Core orb */}
        <circle
          cx="50"
          cy="48"
          r="14"
          fill="url(#qjCore)"
          filter="url(#qjGlow)"
          style={{
            transformOrigin: "50px 48px",
            animation: animated ? "pulseGlow 4s ease-in-out infinite" : undefined,
          }}
        />

        {/* "QJ" monogram */}
        <g
          fill="#eef0ff"
          fontFamily="'Segoe UI', system-ui, sans-serif"
          fontWeight="800"
          filter="url(#qjGlow)"
        >
          <text
            x="50"
            y="54"
            textAnchor="middle"
            fontSize="15"
            letterSpacing="-0.5"
          >
            QJ
          </text>
        </g>

        {/* Top highlight */}
        <polygon
          points="50,10 84,29 50,40 16,29"
          fill="white"
          opacity="0.04"
        />
      </svg>
    </div>
  );
};
