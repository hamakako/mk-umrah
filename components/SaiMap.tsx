export function SaiMap() {
  return (
    <div className="mk-card p-5">
      <h2 className="mb-4 text-xl font-black text-brand-navy">نەخشەی سادەی سەعی</h2>
      <svg viewBox="0 0 760 260" className="h-auto w-full" role="img" aria-label="ڕێگای سەعی نێوان سەفا و مەروا">
        <rect width="760" height="260" rx="18" fill="#F9F6EE" />
        <line x1="140" y1="132" x2="620" y2="132" stroke="#170C79" strokeWidth="18" strokeLinecap="round" />
        <line x1="240" y1="94" x2="520" y2="94" stroke="#8ACBD0" strokeWidth="8" strokeLinecap="round" strokeDasharray="12 16" />
        <circle cx="120" cy="132" r="58" fill="#170C79" />
        <circle cx="640" cy="132" r="58" fill="#8ACBD0" />
        <text x="120" y="142" fill="#FFFFFF" fontSize="34" textAnchor="middle" fontWeight="700">سەفا</text>
        <text x="640" y="142" fill="#170C79" fontSize="34" textAnchor="middle" fontWeight="700">مەروا</text>
        <text x="380" y="180" fill="#170C79" fontSize="30" textAnchor="middle" fontWeight="700">ڕێگای سەعی</text>
      </svg>
    </div>
  );
}
