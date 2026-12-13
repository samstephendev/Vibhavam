import { Briefcase, Cake, Camera, Flower2, GraduationCap, Heart, Megaphone, Mic, Presentation, Rocket, Sparkles, Store, type LucideIcon } from 'lucide-react';
import { createElement } from 'react';

// One icon per service slug. Falls back to Sparkles for new services.
const icons: Record<string, LucideIcon> = {
  'wedding-planning': Heart,
  'theme-weddings': Sparkles,
  'mandap-and-stage-decor': Flower2,
  'photo-and-video': Camera,
  'corporate-events': Briefcase,
  'birthday-parties': Cake,
  conferences: Mic,
  seminars: Presentation,
  exhibitions: Store,
  'promotional-activities': Megaphone,
  'annual-day-celebrations': GraduationCap,
  'product-launches': Rocket,
};

export default function ServiceIcon({ slug, className, strokeWidth }: { slug: string; className?: string; strokeWidth?: number }) {
  return createElement(icons[slug] ?? Sparkles, { className, strokeWidth, 'aria-hidden': true });
}
