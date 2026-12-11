import { ShoppingBag } from 'lucide-react';

// Placeholder image until real product photos are uploaded.
export default function ProductImage({ tone, name, className = '' }: { tone: string; name: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={name}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${tone} 0%, #ffffff 120%)` }}
    >
      <ShoppingBag className="h-1/4 w-1/4 text-ink/15" strokeWidth={1.25} />
      <span className="absolute bottom-3 left-3 right-3 truncate text-xs font-medium text-ink/40">{name}</span>
    </div>
  );
}
