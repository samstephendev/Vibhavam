import type { ReactNode } from 'react';
import Skeleton from '../Skeleton';

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string; // e.g. 'text-right'
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  loading?: boolean;
  empty?: string;
  onRowClick?: (row: T) => void;
}

/** Shared table: a real table on desktop, stacked cards on mobile. */
export default function DataTable<T>({ columns, rows, rowKey, loading, empty = 'Nothing here yet.', onRowClick }: Props<T>) {
  if (loading) {
    return (
      <div className="card space-y-3 p-4">
        {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-10 w-full" />)}
      </div>
    );
  }
  if (rows.length === 0) return <div className="card p-10 text-center text-sm text-ink-muted">{empty}</div>;

  const clickable = onRowClick ? 'cursor-pointer hover:bg-background' : '';

  return (
    <>
      <div className="card hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              {columns.map((c) => <th key={c.header} scope="col" className={`px-4 py-3 font-semibold ${c.className ?? ''}`}>{c.header}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={rowKey(r)} className={clickable} onClick={onRowClick ? () => onRowClick(r) : undefined}>
                {columns.map((c) => <td key={c.header} className={`px-4 py-3 align-middle ${c.className ?? ''}`}>{c.cell(r)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden">
        {rows.map((r) => (
          <li key={rowKey(r)} className={`card p-4 ${clickable}`} onClick={onRowClick ? () => onRowClick(r) : undefined}>
            <dl className="space-y-2 text-sm">
              {columns.map((c) => (
                <div key={c.header} className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">{c.header}</dt>
                  <dd className="min-w-0 text-right">{c.cell(r)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
