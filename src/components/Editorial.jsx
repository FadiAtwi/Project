import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const INTRO_SCHEDULE = '/schedule?class=Intro+Visit';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | REP ROOM Beirut` : 'REP ROOM Beirut | Strength & Conditioning';
  }, [title]);
}

export function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

export function Action({ to, children, kind = 'primary', className = '' }) {
  return <Link to={to} className={`btn btn-${kind} ${className}`.trim()}>{children}<Arrow /></Link>;
}

export function Photo({ name, alt = '', className = '', eager = false }) {
  return <img className={`photo ${className}`.trim()} src={`/images/${name}.jpg`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

export function PageHero({ label, title, intro, image, children }) {
  return (
    <section className={`page-hero${image ? ' page-hero-image' : ''}`}>
      {image && <Photo name={image} className="page-backdrop" eager />}
      <div className="container page-hero-inner">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
        {children && <div className="cta-row">{children}</div>}
      </div>
    </section>
  );
}

export function VisitBand({
  title = 'Come see the club.',
  description = 'Take 30 minutes to walk the floor, meet a coach and talk through how you’d like to train.',
  to = '/first-visit',
  action = 'Plan your first visit',
}) {
  return (
    <section className="visit-band">
      <div className="container visit-inner">
        <div><h2>{title}</h2><p>{description}</p></div>
        <Action to={to} kind="ink">{action}</Action>
      </div>
    </section>
  );
}

export function TextLink({ to, children }) {
  return <Link to={to} className="text-link">{children}<Arrow /></Link>;
}

