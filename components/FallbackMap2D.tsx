export function FallbackMap2D() {
  return (
    <div className="mk-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-black text-brand-navy">نەخشەی ٢D</h2>
        <span className="rounded-full bg-brand-teal/25 px-3 py-1 text-xs font-black text-brand-navy">جێگرەوە</span>
      </div>
      <svg viewBox="0 0 640 420" className="h-auto w-full" role="img" aria-label="نەخشەی سادەی تەواف">
        <rect width="640" height="420" rx="18" fill="#F9F6EE" />
        <circle cx="320" cy="210" r="154" fill="none" stroke="#8ACBD0" strokeWidth="16" strokeDasharray="12 14" />
        <path d="M320 56 A154 154 0 0 0 166 210" fill="none" stroke="#170C79" strokeWidth="10" strokeLinecap="round" />
        <polygon points="167,184 150,220 190,216" fill="#170C79" />
        <rect x="264" y="154" width="112" height="112" rx="8" fill="#17152A" />
        <rect x="264" y="174" width="112" height="18" fill="#8ACBD0" />
        <circle cx="470" cy="182" r="18" fill="#170C79" />
        <circle cx="410" cy="302" r="14" fill="#8ACBD0" />
        <text x="320" y="222" fill="#FFFFFF" fontSize="28" textAnchor="middle" fontWeight="700">کەعبە</text>
        <text x="474" y="150" fill="#170C79" fontSize="22" textAnchor="middle" fontWeight="700">حەجەری ئەسوەد</text>
        <text x="410" y="342" fill="#170C79" fontSize="22" textAnchor="middle" fontWeight="700">مەقامی ئیبراهیم</text>
        <text x="160" y="104" fill="#170C79" fontSize="24" textAnchor="middle" fontWeight="700">ڕێگای تەواف</text>
      </svg>
    </div>
  );
}
