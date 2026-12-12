import { formatMoney } from '../lib/money';

export default function Price({ price, mrp, large = false }: { price: number; mrp?: number; large?: boolean }) {
  const off = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={large ? 'text-2xl font-bold' : 'font-semibold'}>{formatMoney(price)}</span>
      {off > 0 && (
        <>
          <span className="text-sm text-ink-muted line-through">{formatMoney(mrp!)}</span>
          <span className="text-sm font-medium text-success">{off}% off</span>
        </>
      )}
    </div>
  );
}
