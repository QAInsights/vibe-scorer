import { AlertTriangle } from "lucide-react";

export default function Disclaimer() {
  return (
    <div className="border border-white/10 p-4 mt-4" data-testid="disclaimer">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#F59E0B] mt-0.5 flex-shrink-0" />
        <p className="text-xs text-[#71717A] leading-relaxed">
          The Vibe Score is a probabilistic heuristic, not a definitive classification. 
          Many high-quality human-authored projects share signals with AI-generated code. 
          This score is intended for curiosity and conversation, not judgment.
        </p>
      </div>
    </div>
  );
}
