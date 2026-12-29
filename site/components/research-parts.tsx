import { FileText, Globe, Presentation } from 'lucide-react';
import type { ResearchItem } from '@/lib/content';
// The icon hints at what a link opens: a poster, a web page, or a document.
export function LinkIcon({ label, size = 19 }: { label: string; size?: number }) {
  const Icon = /poster/i.test(label) ? Presentation : /website|page/i.test(label) ? Globe : FileText;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
export function Authors({ item, numbered = false }: { item: ResearchItem; numbered?: boolean }) {
  return <>{item.authors.map((author, i) => <span key={author}>{i > 0 && ', '}{author === 'Travis Kim' ? <strong>{author}</strong> : author}{numbered && item.affiliations && <sup>{i + 1}</sup>}</span>)}</>;
}
