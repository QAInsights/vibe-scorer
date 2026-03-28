import { useState } from "react";
import { ChevronDown } from "lucide-react";

function getScoreColor(score, maxScore) {
  const pct = maxScore > 0 ? score / maxScore : 0;
  if (pct > 0.66) return "#EF4444";
  if (pct > 0.33) return "#F59E0B";
  return "#059669";
}

export default function SignalCard({ signal }) {
  const [expanded, setExpanded] = useState(false);
  const color = getScoreColor(signal.score, signal.max_score);
  const pct = signal.max_score > 0 ? (signal.score / signal.max_score) * 100 : 0;

  return (
    <div
      className="border border-white/10 p-4 hover:border-white/20 transition-colors cursor-pointer h-full"
      onClick={() => setExpanded(!expanded)}
      data-testid={`signal-card-${signal.id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium text-[#F4F4F5] pr-2 leading-tight">
          {signal.name}
        </span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="font-mono text-sm font-semibold tabular-nums" style={{ color }}>
            {signal.score}
            <span className="text-[#52525B]">/{signal.max_score}</span>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#52525B] transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      <div className="h-1 w-full bg-white/5 mb-2">
        <div
          className="h-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? "max-h-48 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-xs text-[#A1A1AA] leading-relaxed">{signal.label}</p>
        {signal.detail && (
          <p className="text-xs text-[#52525B] mt-2 font-mono leading-relaxed">
            {signal.detail}
          </p>
        )}
      </div>
    </div>
  );
}
