'use client';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Empty, EmptyTitle } from '@/components/ui/empty';
import { Media } from '@/components/media';
import { Authors, LinkIcon } from '@/components/research-parts';
import { asset, research, researchDates } from '@/lib/content';
import type { ResearchItem } from '@/lib/content';
function ResearchEntry({ item }: { item: ResearchItem }) {
  const details = item.sections.length ? asset(`/research/${item.id}/`) : '';
  const image = <Media src={item.image} alt="" label="Image coming soon" />;
  return <article id={item.id} className="research-entry">
    {details ? <a href={details} className="research-image" data-fit={item.coverFit || undefined} tabIndex={-1} aria-hidden="true">{image}</a> : <div className="research-image" data-fit={item.coverFit || undefined} aria-hidden="true">{image}</div>}
    <div>
      <span className="status-label" data-status={item.status}>{item.status}</span>
      <h2>{details ? <a href={details}>{item.title}</a> : item.title}</h2>
      <p className="research-dates">{researchDates(item)}</p>
      <p className="research-credit">{item.authors.length > 0 && <Authors item={item} />}{item.publicationNote && <> <em className="research-venue">{item.publicationNote}</em></>}{item.credit && <span className="research-support">{item.credit}</span>}</p>
      <div className="research-actions">{item.links.map(link => <a key={link.label} className={link.showLabel ? 'details-button link-button' : 'icon-button'} href={asset(link.url)} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}: ${item.title}`} title={link.label}><LinkIcon label={link.label} size={link.showLabel ? 16 : 19} />{link.showLabel && link.label}</a>)}{details && <a className="details-button" href={details} aria-label={`Details: ${item.title}`}>Details</a>}</div>
    </div>
  </article>;
}
export default function ResearchList() {
  return <Tabs defaultValue="All" className="filter-tabs"><TabsList variant="line" className="filters" aria-label="Research status">{['All', 'Completed', 'Ongoing'].map(status => <TabsTrigger key={status} value={status} className={status === 'All' ? 'research-filter-all' : status === 'Completed' ? 'research-filter-completed' : 'research-filter-progress'}>{status}</TabsTrigger>)}</TabsList>{['All', 'Completed', 'Ongoing'].map(status => {
    const items = research.filter(item => status === 'All' || item.status === status);
    return <TabsContent key={status} value={status}><div className="research-list">{items.length ? items.map(item => <ResearchEntry key={item.id} item={item} />) : <Empty className="research-empty"><EmptyTitle>No completed research yet.</EmptyTitle></Empty>}</div></TabsContent>;
  })}</Tabs>;
}
