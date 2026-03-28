import { useState } from "react";
import { Search, Zap, Github } from "lucide-react";

const EXAMPLES = [
  { name: "facebook/react", label: "React" },
  { name: "tiangolo/fastapi", label: "FastAPI" },
  { name: "karpathy/nanoGPT", label: "nanoGPT" },
];

export default function VibeInput({ onAnalyze }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) onAnalyze(url.trim());
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-2xl animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-8 h-8 text-[#FF6B00]" strokeWidth={2.5} />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F4F5]">
            Vibe<span className="text-[#FF6B00]">Meter</span>
          </h1>
        </div>
        <p className="text-[#A1A1AA] text-base sm:text-lg mb-10 ml-[44px]">
          Detect AI-generated code in any public GitHub repo
        </p>

        <form onSubmit={handleSubmit} className="flex gap-0 mb-6">
          <div className="relative flex-1">
            <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://github.com/owner/repo"
              className="w-full h-14 bg-[#121212] border border-white/10 pl-12 pr-4 text-[#F4F4F5] font-mono text-sm placeholder:text-[#52525B] focus:outline-none focus:border-[#FF6B00] transition-colors"
              data-testid="repo-url-input"
            />
          </div>
          <button
            type="submit"
            disabled={!url.trim()}
            className="h-14 px-6 sm:px-8 bg-[#FF6B00] text-black font-bold uppercase tracking-wider text-sm hover:bg-[#FF8533] transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
            data-testid="analyze-button"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Analyze</span>
          </button>
        </form>

        <div className="flex items-center gap-4 ml-1">
          <span className="text-xs text-[#52525B] font-mono uppercase tracking-wider">
            Try:
          </span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.name}
              onClick={() => onAnalyze(`https://github.com/${ex.name}`)}
              className="text-xs text-[#71717A] hover:text-[#FF6B00] transition-colors font-mono underline underline-offset-4 decoration-white/10 hover:decoration-[#FF6B00]/50"
              data-testid="example-repo-link"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
