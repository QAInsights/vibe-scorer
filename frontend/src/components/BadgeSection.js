import { Info } from "lucide-react";

function BadgeGroup({ data }) {
  if (!data) return null;
  const hasItems = data.items && data.items.length > 0;

  return (
    <div className="border border-white/10 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Info className="w-3.5 h-3.5 text-[#52525B]" />
        <span className="text-sm font-medium text-[#F4F4F5]">{data.name}</span>
        <span className="font-mono text-[10px] text-[#52525B] uppercase tracking-widest ml-auto">
          Not Scored
        </span>
      </div>

      {hasItems ? (
        <div className="flex flex-wrap gap-2 mb-3">
          {data.items.map((item) => (
            <span
              key={item}
              className="font-mono text-xs uppercase tracking-widest px-3 py-1.5 border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:border-[#FF6B00]/50 transition-colors"
              data-testid={`badge-${item.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}

      <p className="text-xs text-[#52525B] font-mono">{data.note}</p>
    </div>
  );
}

export default function BadgeSection({ informational }) {
  if (!informational || informational.length === 0) return null;

  return (
    <div data-testid="badge-section">
      <h2 className="text-lg font-semibold tracking-tight mb-4 flex items-center gap-3">
        <span className="text-[#F4F4F5]">Detected Tools & SDKs</span>
        <span className="font-mono text-[10px] text-[#52525B] uppercase tracking-widest border border-white/10 px-2 py-0.5">
          Informational
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {informational.map((data) => (
          <BadgeGroup key={data.id} data={data} />
        ))}
      </div>
    </div>
  );
}
