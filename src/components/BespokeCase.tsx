import React, { CSSProperties } from 'react';
import { Link } from '@tanstack/react-router';
import { FiArrowUpRight } from 'react-icons/fi';
import ReactMarkdown from 'react-markdown';
import { Seo } from './Seo';
import type { Project } from '../types';
import { treatments, type Treatment } from './bespokeTreatments';
import './BespokeCase.css';

const mediaUrl = (g: unknown): string | undefined =>
  typeof g === 'string' ? g : (g as { url?: string })?.url;
const mediaPoster = (g: unknown): string | undefined =>
  typeof g === 'string' ? undefined : (g as { poster?: string })?.poster;

function Media({ src, alt, poster, className = '' }: { src?: string; alt: string; poster?: string; className?: string }) {
  const [small, setSmall] = React.useState(false);
  if (!src) return null;
  if (/\.(mp4|webm)(\?|$)/.test(src)) {
    return <video className={`bcMedia ${className}`} src={src} poster={poster} autoPlay muted loop playsInline aria-label={alt} />;
  }
  return <img className={`bcMedia ${className} ${small ? 'bcMedia--small' : ''}`} src={src} alt={alt} loading="lazy"
    onLoad={(e) => { const i = e.currentTarget; setSmall(Boolean(i.naturalWidth) && i.naturalWidth < 700); }} />;
}

export function hasTreatment(slug: string) {
  return Object.prototype.hasOwnProperty.call(treatments, slug);
}

export default function BespokeCase({ slug, project }: { slug: string; project: Project }) {
  const t: Treatment = treatments[slug];
  const items = (project.gallery || []).filter((g) => mediaUrl(g));
  const gallery = items.map(mediaUrl) as string[];
  const posterFor = (src?: string) => mediaPoster(items.find((g) => mediaUrl(g) === src));
  const heroSrc = project.hero?.video || project.hero?.image;
  const sections = project.sections || [];
  const meta = project.metadata || {};

  const style = {
    '--bg': t.palette.bg, '--ink': t.palette.ink, '--muted': t.palette.muted, '--accent': t.palette.accent,
    '--panel': t.palette.panel, '--panel-ink': t.palette.panelInk, '--rule': t.palette.rule,
    '--display': t.type.display, '--body': t.type.body,
    '--display-weight': t.type.displayWeight, '--display-case': t.type.displayCase,
    '--display-track': t.type.displayTrack, '--display-style': t.type.displayStyle ?? 'normal',
  } as CSSProperties;

  // Pair each section after the first with an image, cycling through the gallery.
  const pick = (i: number) => (gallery.length ? gallery[i % gallery.length] : undefined);

  return <article className={`bc bc--${t.layout}`} style={style} data-project={slug}>
    {t.fonts && <link rel="stylesheet" href={t.fonts} />}
    <Seo path={`/projects/${slug}`} title={project.title} type="article"
      image={project.hero?.poster || project.hero?.image || gallery[0]} description={project.subtitle || project.description || ''} />

    <header className="bcCover">
      <div className="bcCoverMedia"><Media src={heroSrc} poster={project.hero?.poster} alt={project.hero?.alt || project.title} /></div>
      <div className="bcCoverText">
        <p className="bcKicker">{t.kicker}</p>
        <h1>{t.title ?? project.title}</h1>
        <p className="bcLede">{project.subtitle}</p>
      </div>
      <dl className="bcFacts">
        {meta.client && <div><dt>Client</dt><dd>{meta.client}</dd></div>}
        {meta.role && <div><dt>Role</dt><dd>{meta.role}</dd></div>}
        {meta.date && <div><dt>Year</dt><dd>{meta.date}</dd></div>}
        {meta.technologies && <div><dt>Tools</dt><dd>{meta.technologies}</dd></div>}
      </dl>
    </header>

    {sections[0] && <section className="bcOpen">
      <h2>{sections[0].title}</h2>
      <div className="bcProse"><ReactMarkdown>{sections[0].content}</ReactMarkdown></div>
    </section>}

    {t.statement && <section className="bcStatement"><p>{t.statement}</p></section>}

    {gallery.length > 0 && <section className="bcPlate"><Media src={gallery[0]} poster={posterFor(gallery[0])} alt={`${project.title}, overview`} /></section>}

    {sections.slice(1).map((s, i) => {
      const img = pick(i + 1);
      return <section key={i} className={`bcRow ${i % 2 ? 'bcRow--flip' : ''} ${i === sections.length - 2 ? 'bcRow--last' : ''}`}>
        <div className="bcCopy">
          <span className="bcNum">{String(i + 1).padStart(2, '0')}</span>
          <h2>{s.title}</h2>
          <div className="bcProse"><ReactMarkdown>{s.content}</ReactMarkdown></div>
        </div>
        {img ? <figure className="bcFig"><Media src={img} poster={posterFor(img)} alt={`${project.title}: ${s.title}`} /></figure> : <div className="bcFig bcFig--empty" />}
      </section>;
    })}

    {gallery.length > 2 && <section className="bcGrid">
      {gallery.slice(1).map((g, i) => <figure key={g} className={`bcTile bcTile--${i % 5}`}><Media src={g} poster={posterFor(g)} alt={`${project.title}, image ${i + 2}`} /></figure>)}
    </section>}

    {t.stats && <section className="bcStats">
      {t.stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
    </section>}

    <footer className="bcEnd">
      {project.link && /^https?:/.test(project.link) && <a href={project.link}>Visit the live site <FiArrowUpRight /></a>}
      <Link to="/portfolio">All projects <FiArrowUpRight /></Link>
    </footer>
  </article>;
}
