export default function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="flex w-max animate-marquee items-center">
        {row.map((t, i) => (
          <span key={i} className="flex items-center text-sm font-medium uppercase tracking-widest text-ivory/70">
            <span>{t}</span>
            <span className="mx-6 text-gold/60">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
