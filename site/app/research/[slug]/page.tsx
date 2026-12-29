import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Media } from '@/components/media';
import { RichText } from '@/components/rich-text';
import { Authors, LinkIcon } from '@/components/research-parts';
import { asset, detailedResearch, researchDates } from '@/lib/content';
import type { ResearchFigure } from '@/lib/content';
export const dynamicParams = false;
export function generateStaticParams() { return detailedResearch.map(item => ({ slug: item.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: detailedResearch.find(item => item.id === slug)?.title || 'Project not found' };
}
function Figures({ figures }: { figures: ResearchFigure[] }) {
  return <div className="research-figures">{figures.map(figure => <figure key={figure.src}><a href={asset(figure.src)} target="_blank" rel="noopener noreferrer" aria-label="Open figure at full size"><Media src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} /></a><figcaption><RichText text={figure.caption} /></figcaption></figure>)}</div>;
}
// A block whose lines all start "1) ", "2) " and so on is a numbered list; anything else is a paragraph.
function Block({ text }: { text: string }) {
  const lines = text.split('\n');
  if (!lines.every(line => /^\d+\) /.test(line))) return <p><RichText text={text} /></p>;
  return <ol>{lines.map(line => <li key={line}><RichText text={line.replace(/^\d+\) /, '')} /></li>)}</ol>;
}
export default async function ResearchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = detailedResearch.find(entry => entry.id === slug);
  if (!item) notFound();
  const figures = item.figures ?? [];
  // Real figures replace the thumbnail, which is only an icon for most projects.
  const showImage = item.image && !figures.length;
  return <main id="main" className="page research-detail">
    <a className="back-link" href={asset('/research/')}>← Research</a>
    <header>
      {item.publicationNote && <p className="research-venue">{item.publicationNote}</p>}
      <h1>{item.title}</h1>
      {item.authors.length > 0 && <p className="detail-authors"><Authors item={item} numbered /></p>}
      {item.affiliations && <p className="detail-affiliations">{item.affiliations.map((name, i) => <span key={name}>{i > 0 && ' · '}<sup>{i + 1}</sup>{name}</span>)}</p>}
      {item.credit && <p className="detail-affiliations">{item.credit}</p>}
      <p className="research-dates">{item.status} · {researchDates(item)}</p>
      <div className="research-actions">{item.links.map(link => <a key={link.label} className="details-button" href={asset(link.url)} target="_blank" rel="noopener noreferrer"><LinkIcon label={link.label} size={16} />{link.label}</a>)}</div>
    </header>
    {showImage && <div className="detail-image" data-fit={item.coverFit || undefined}><Media src={item.image} alt={item.title} /></div>}
    {item.sections.map(section => <section key={section.title}><h2>{section.title}</h2>{section.text.split('\n\n').map((block, i) => <Block key={i} text={block} />)}{section.figures && <Figures figures={section.figures} />}</section>)}
    {figures.length > 0 && <section><h2>Figures and findings</h2><Figures figures={figures} /></section>}
    <a className="back-link bottom-back" href={asset('/research/')}>← Research</a>
  </main>;
}
