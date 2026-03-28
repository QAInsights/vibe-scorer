import { useState, useEffect } from "react";

const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScoreGauge({ score, band, bandColor, signalsAnalyzed }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const startTime = performance.now();
    let raf;
    const animate = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(score * eased));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const offset = CIRCUMFERENCE * (1 - animatedScore / 100);

  return (
    <div
      className="border border-white/10 p-6 sm:p-8 flex flex-col items-center justify-center h-full"
      data-testid="vibe-score-gauge"
    >
      <div className="relative animate-gauge-pulse" style={{ "--glow-color": `${bandColor}40` }}>
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle
            cx="100" cy="100" r={RADIUS}
            fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6"
          />
          <circle
            cx="100" cy="100" r={RADIUS}
            fill="none" stroke={bandColor} strokeWidth="6"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            strokeLinecap="butt"
            transform="rotate(-90 100 100)"
            style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-mono text-5xl font-bold tabular-nums"
            style={{ color: bandColor }}
            data-testid="vibe-score-number"
          >
            {animatedScore}
          </span>
          <span className="text-xs text-[#71717A] font-mono mt-1">/100</span>
        </div>
      </div>

      <div className="mt-4 text-center">
        <span
          className="font-mono text-sm font-semibold uppercase tracking-wider"
          style={{ color: bandColor }}
          data-testid="vibe-score-band"
        >
          {band}
        </span>
        <p className="text-xs text-[#52525B] mt-2 font-mono">
          Based on {signalsAnalyzed} signals analyzed
        </p>
      </div>
    </div>
  );
}
