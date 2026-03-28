import { Star, GitFork, Eye, CircleDot, ExternalLink, Calendar } from "lucide-react";

function StatItem({ icon: Icon, value, label }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="w-3.5 h-3.5 text-[#52525B]" />
      <span className="text-[#F4F4F5] font-mono tabular-nums">{value?.toLocaleString?.() ?? value}</span>
      <span className="text-[#52525B] text-xs">{label}</span>
    </div>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });
}

export default function RepoSummary({ info }) {
  if (!info) return null;
  return (
    <div className="border border-white/10 p-6 sm:p-8 h-full" data-testid="repo-summary-card">
      <div className="flex items-start gap-4 mb-6">
        <img
          src={info.owner_avatar}
          alt={info.owner_login}
          className="w-12 h-12 border border-white/10"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-semibold tracking-tight truncate">{info.full_name}</h2>
            <a
              href={info.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#71717A] hover:text-[#FF6B00] transition-colors flex-shrink-0"
              data-testid="repo-github-link"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          {info.description && (
            <p className="text-sm text-[#A1A1AA] mt-1 line-clamp-2">{info.description}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatItem icon={Star} value={info.stars} label="stars" />
        <StatItem icon={GitFork} value={info.forks} label="forks" />
        <StatItem icon={Eye} value={info.watchers} label="watchers" />
        <StatItem icon={CircleDot} value={info.open_issues} label="issues" />
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#71717A] font-mono">
        {info.language && (
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#FF6B00]" />
            {info.language}
          </span>
        )}
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3" />
          Created {formatDate(info.created_at)}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3" />
          Pushed {formatDate(info.pushed_at)}
        </span>
      </div>
    </div>
  );
}
