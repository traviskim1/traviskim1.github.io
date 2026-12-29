'use client';
import { Fragment } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Empty, EmptyTitle } from '@/components/ui/empty';
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle } from '@/components/ui/popover';
import { Media } from '@/components/media';
import { RichText } from '@/components/rich-text';
import { asset, research, researchDates } from '@/lib/content';
type ResearchFigure = { src: string; alt: string; caption: string; width: number; height: number; wide: boolean };
type ResearchLink = { label: string; url: string; description: string };
// A link either leaves the page or explains the project in place, so the blurb opens on hover as well as on click.
function ResearchLink({ link }: { link: ResearchLink }) {
  return link.url ? <a className="small-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}{'\u00a0'}<span aria-hidden="true">↗</span></a> : <Popover><PopoverTrigger openOnHover delay={150} closeDelay={200} className="small-link blurb-trigger">{link.label}</PopoverTrigger><PopoverContent side="bottom" align="start" sideOffset={10} className="blurb-popup"><PopoverTitle className="sr-only">{link.label}</PopoverTitle><p><RichText text={link.description} /></p></PopoverContent></Popover>;
}
// The note and the links share one wrapping row, separated by dots so they read as one line wherever there is room.
function ResearchFooter({ note, links }: { note: string; links: ResearchLink[] }) {
  const parts = [...(note ? [<em key="note" className="pending-note">{note}</em>] : []), ...links.map(link => <ResearchLink key={link.label} link={link} />)];
  return <div className="research-links">{parts.map((part, index) => <Fragment key={index}>{index > 0 && <span className="link-dot" aria-hidden="true">·</span>}{part}</Fragment>)}</div>;
}
export default function ResearchList() {
  return <Tabs defaultValue="All" className="filter-tabs"><TabsList variant="line" className="filters" aria-label="Research status">{['All', 'Completed', 'Ongoing'].map(status => <TabsTrigger key={status} value={status} className={status === 'All' ? 'research-filter-all' : status === 'Completed' ? 'research-filter-completed' : 'research-filter-progress'}>{status}</TabsTrigger>)}</TabsList>{['All', 'Completed', 'Ongoing'].map(status => {
    const items = research.filter(item => status === 'All' || item.status === status);
    return <TabsContent key={status} value={status}><div className="research-list">{items.length ? items.map(item => {
      const links: ResearchLink[] = [...(item.url ? [{ label: item.linkLabel || 'Project description', url: item.url, description: '' }] : []), ...item.links];
      // Optional, one per author in the same order: affiliations[0] belongs to authors[0].
      const affiliations = (item as { affiliations?: string[] }).affiliations ?? [];
      const figures = (item as { figures?: ResearchFigure[] }).figures ?? [];
      return <article key={item.id} id={item.id} className="research-entry"><div className="research-image" data-fit={item.coverFit || undefined}><Media src={item.image} alt={item.title} label="Image coming soon" /></div><div><span className="status-label" data-status={item.status}>{item.status}</span><h2>{item.title}</h2><p className="research-dates">{researchDates(item)}</p><p className="research-credit">{item.authors.length ? item.authors.map((author, i) => <span key={author}>{i > 0 && ', '}{author === 'Travis Kim' ? <strong>{author}</strong> : author}{affiliations.length > 0 && <sup>{i + 1}</sup>}</span>) : item.credit}{affiliations.length > 0 && <span className="research-affiliations">{affiliations.map((name, i) => <span key={name}>{i > 0 && ' · '}<sup>{i + 1}</sup>{name}</span>)}</span>}{item.authors.length > 0 && item.credit && <span className="research-affiliations">{item.credit}</span>}</p>{item.description && <p className="research-description">{item.description}</p>}<ResearchFooter note={item.url ? '' : item.publicationNote} links={links} /></div>{figures.length > 0 && <div className="research-figures">{figures.map(figure => <figure key={figure.src} data-wide={figure.wide || undefined}><a href={asset(figure.src)} target="_blank" rel="noopener noreferrer" aria-label="Open figure at full size"><Media src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} /></a><figcaption><RichText text={figure.caption} /></figcaption></figure>)}</div>}</article>;
    }) : <Empty className="research-empty"><EmptyTitle>No completed research yet.</EmptyTitle></Empty>}</div></TabsContent>;
  })}</Tabs>;
}
