export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm font-bold text-brand-navy">
        <span>{label ?? "پێشکەوتن"}</span>
        <span className="ltr">{safeValue}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-brand-navy/10" role="progressbar" aria-valuenow={safeValue} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full rounded-full bg-brand-teal transition-all duration-500"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
