import { discountPercent, formatMoney } from '../lib/money';

export default function Price({ price, mrp, large = false }: { price: number; mrp: number; large?: boolean }) {
  const off = discountPercent(price, mrp);
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-semibold text-ink ${large ? 'text-2xl' : 'text-base'}`}>{formatMoney(price)}</span>
      {off > 0 && (
        <>
          <span className={`text-ink-muted line-through ${large ? 'text-base' : 'text-xs'}`}>{formatMoney(mrp)}</span>
          <span className={`font-medium text-success ${large ? 'text-sm' : 'text-xs'}`}>{off}% off</span>
        </>
      )}
    </div>
  );
}
