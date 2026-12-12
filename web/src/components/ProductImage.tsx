import { Flower2, Gift, Lamp, Mail, Package, Sparkles } from 'lucide-react';

// Placeholder until real product photos exist: a soft tile with a category icon.
const icons = { 1: Mail, 2: Gift, 3: Package, 4: Flower2, 5: Sparkles, 6: Lamp } as const;

export default function ProductImage({ categoryId, className = '' }: { categoryId: number; className?: string }) {
  const Icon = icons[categoryId as keyof typeof icons] ?? Gift;
  return (
    <div className={`flex aspect-square items-center justify-center bg-primary-soft ${className}`}>
      <Icon className="h-1/3 w-1/3 text-primary/70" strokeWidth={1.25} aria-hidden />
    </div>
  );
}
