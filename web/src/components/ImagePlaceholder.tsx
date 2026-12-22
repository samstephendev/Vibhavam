import { ImageIcon } from 'lucide-react';

interface Props {
  label: string; // what photo goes here, e.g. "Hero photo"
  src?: string; // once a real photo exists, pass it and the placeholder disappears
  alt?: string;
  className?: string; // size and aspect ratio, e.g. "aspect-video w-full"
}

/** Grey box with an icon and a label, used until real event photos are added. */
export default function ImagePlaceholder({ label, src, alt = '', className = '' }: Props) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
  return (
    <div
      role="img"
      aria-label={`${label} (photo coming soon)`}
      className={`flex flex-col items-center justify-center gap-2 bg-secondary-soft bg-[repeating-linear-gradient(135deg,transparent,transparent_12px,rgb(var(--c-line)/0.6)_12px,rgb(var(--c-line)/0.6)_13px)] text-ink-muted ${className}`}
    >
      <ImageIcon className="h-7 w-7 opacity-60" strokeWidth={1.5} aria-hidden />
      <span className="px-3 text-center text-xs font-medium">{label}</span>
    </div>
  );
}
