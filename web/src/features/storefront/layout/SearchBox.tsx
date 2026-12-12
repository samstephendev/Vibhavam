import { Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function SearchBox({ className = '' }: { className?: string }) {
  const [params] = useSearchParams();
  const urlQ = params.get('q') ?? '';
  const [q, setQ] = useState(urlQ);
  const [seenQ, setSeenQ] = useState(urlQ);
  const navigate = useNavigate();

  // Show the current search (or clear it) when the URL changes.
  if (urlQ !== seenQ) {
    setSeenQ(urlQ);
    setQ(urlQ);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop');
  }

  return (
    <form onSubmit={submit} role="search" className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search cards, gifts, garlands…"
        aria-label="Search products"
        className="input h-10 bg-background pl-9"
      />
    </form>
  );
}
