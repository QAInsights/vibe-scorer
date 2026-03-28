import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

const STEPS = [
  "Fetching repository metadata",
  "Analyzing owner profile",
  "Checking recent activity",
  "Scanning repository contents",
  "Reading README",
  "Examining commit history",
  "Mapping file tree",
  "Sampling source code",
  "Checking dependencies",
];

export default function AnalysisProgress() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6" data-testid="analysis-progress">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-3 mb-8">
          <Loader2 className="w-5 h-5 text-[#FF6B00] animate-spin" />
          <span className="font-mono text-sm text-[#FF6B00] uppercase tracking-wider">
            Analyzing
          </span>
        </div>
        <div className="space-y-1">
          {STEPS.map((step, i) => {
            const isDone = i < currentStep;
            const isCurrent = i === currentStep;
            const isPending = i > currentStep;
            return (
              <div
                key={step}
                className={`flex items-center gap-3 py-1.5 font-mono text-sm transition-all duration-300 ${
                  isDone ? "text-[#52525B]" : isCurrent ? "text-[#F4F4F5]" : "text-[#27272A]"
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="w-5 text-right text-xs tabular-nums">
                  {isDone ? (
                    <span className="text-[#059669]">{"\u2713"}</span>
                  ) : isCurrent ? (
                    <span className="text-[#FF6B00] animate-blink">{"\u25B8"}</span>
                  ) : (
                    <span>{"\u00B7"}</span>
                  )}
                </span>
                <span>{step}</span>
                {isCurrent && (
                  <span className="text-[#FF6B00] animate-blink ml-1">_</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 h-0.5 w-full bg-white/5 overflow-hidden">
          <div
            className="h-full bg-[#FF6B00] transition-all duration-700 ease-out"
            style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
