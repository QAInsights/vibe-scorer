import { useState, useCallback } from "react";
import "@/App.css";
import axios from "axios";
import VibeInput from "@/components/VibeInput";
import AnalysisProgress from "@/components/AnalysisProgress";
import ScoreGauge from "@/components/ScoreGauge";
import RepoSummary from "@/components/RepoSummary";
import SignalGrid from "@/components/SignalGrid";
import BadgeSection from "@/components/BadgeSection";
import Disclaimer from "@/components/Disclaimer";
import { ArrowLeft, AlertTriangle } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [view, setView] = useState("input");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = useCallback(async (url) => {
    setView("analyzing");
    setError("");
    setResult(null);
    try {
      const response = await axios.get(`${API}/analyze`, {
        params: { repo_url: url },
        timeout: 90000,
      });
      setResult(response.data);
      setView("results");
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        "Analysis failed. Please check the URL and try again.";
      setError(msg);
      setView("error");
    }
  }, []);

  const handleBack = useCallback(() => {
    setView("input");
    setResult(null);
    setError("");
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F4F4F5]">
      {view === "input" && <VibeInput onAnalyze={handleAnalyze} />}

      {view === "analyzing" && <AnalysisProgress />}

      {view === "error" && (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
          <div className="border border-red-500/30 p-8 max-w-lg w-full animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span className="text-red-500 font-mono text-sm uppercase tracking-wider">Error</span>
            </div>
            <p className="text-[#A1A1AA] text-sm mb-6" data-testid="error-message">{error}</p>
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-sm text-[#FF6B00] hover:text-[#FF8533] transition-colors font-mono"
              data-testid="try-again-button"
            >
              <ArrowLeft className="w-4 h-4" />
              Try another repo
            </button>
          </div>
        </div>
      )}

      {view === "results" && result && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-sm text-[#71717A] hover:text-[#FF6B00] transition-colors font-mono mb-8 opacity-0 animate-fade-in"
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4" />
            Analyze another repo
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-1 opacity-0 animate-fade-in stagger-1">
              <ScoreGauge
                score={result.total_score}
                band={result.band}
                bandColor={result.band_color}
                signalsAnalyzed={result.signals_analyzed}
              />
            </div>
            <div className="lg:col-span-2 opacity-0 animate-fade-in stagger-2">
              <RepoSummary info={result.repo_info} />
            </div>
          </div>

          <div className="opacity-0 animate-fade-in stagger-3 mb-8">
            <h2 className="text-lg font-semibold tracking-tight mb-4 flex items-center gap-3">
              <span className="text-[#F4F4F5]">Signal Breakdown</span>
              <span className="font-mono text-xs text-[#71717A]">
                {result.total_score}/100
              </span>
            </h2>
            <SignalGrid signals={result.signals} />
          </div>

          <div className="opacity-0 animate-fade-in stagger-5 mb-8">
            <BadgeSection informational={result.informational} />
          </div>

          {result.rate_limited && (
            <div className="border border-amber-500/30 p-4 mb-8 opacity-0 animate-fade-in stagger-6">
              <p className="text-amber-500 text-sm font-mono">
                GitHub API rate limit was hit during analysis. Some signals may be incomplete.
              </p>
            </div>
          )}

          <div className="opacity-0 animate-fade-in stagger-7">
            <Disclaimer />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
