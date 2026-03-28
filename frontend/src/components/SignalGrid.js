import SignalCard from "@/components/SignalCard";

export default function SignalGrid({ signals }) {
  if (!signals || signals.length === 0) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="signal-grid">
      {signals.map((signal, i) => (
        <div key={signal.id} className={`opacity-0 animate-fade-in stagger-${i + 1}`}>
          <SignalCard signal={signal} />
        </div>
      ))}
    </div>
  );
}
