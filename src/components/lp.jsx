import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE, portraits, img } from '../data/site';
import '../styles/lp.css';

gsap.registerPlugin(ScrollTrigger);

export const Icon = ({ name, className = '' }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{name}</span>
);

/** Scroll reveals + transparent-over-hero header, shared by every inner page. */
export function useLpFx(deps = []) {
  const ref = useRef(null);

  useEffect(() => {
    document.body.classList.add('is-home');
    return () => document.body.classList.remove('is-home');
  }, []);

  useEffect(() => {
    if (!ref.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 46, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
      gsap.utils.toArray('.reveal-group').forEach((group) => {
        gsap.fromTo(group.children, { y: 54, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray('.parallax').forEach((el) => {
        gsap.to(el, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, ref);
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

export function Counter({ n, suffix = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: n, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [n, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

/* ---------- hero ---------- */
export function PageHero({ crumbs = [], eyebrow, title, lead, image, actions, aside, compact = false }) {
  return (
    <section className={`lp-hero ${compact ? 'lp-hero--compact' : ''} ${aside ? 'lp-hero--aside' : ''}`}>
      {image && <img className="lp-hero__bg" src={image} alt="" />}
      <div className="lp-hero__shade" />
      <div className="lp-hero__lines" />
      <div className="lx-container lp-hero__inner">
        <div className="lp-hero__copy">
          {crumbs.length > 0 && (
            <nav className="lp-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={i}>
                  {c.to ? <Link to={c.to}>{c.label}</Link> : <b>{c.label}</b>}
                  {i < crumbs.length - 1 && <Icon name="chevron_right" />}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <span className="lx-pill"><span className="lx-pill__dot" />{eyebrow}</span>}
          <h1>{title}</h1>
          {lead && <p className="lp-hero__lead">{lead}</p>}
          {actions && <div className="lx-hero__actions">{actions}</div>}
        </div>
        {aside && <div className="lp-hero__aside">{aside}</div>}
      </div>
    </section>
  );
}

/* ---------- glass lead form (Let's Start the Conversation) ---------- */
export function LeadForm({ context = '', title = "Let's start the conversation", sub, button = 'Book free consultation', showTrust = true }) {
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    e.target.reset();
    setTimeout(() => setDone(false), 6000);
  };
  return (
    <aside className="lx-form lp-leadform" id="start">
      <div className="lx-form__glow" />
      {done ? (
        <div className="lx-form__done">
          <Icon name="check_circle" />
          <h3>Thank you</h3>
          <p>A consultant will contact you within one working day.</p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <span className="lx-eyebrow">Free consultation</span>
          <h3>{title}</h3>
          {sub && <p className="lp-leadform__sub">{sub}</p>}
          {context && <input type="hidden" name="context" value={context} />}
          <label className="lx-field"><Icon name="person" /><input type="text" name="name" placeholder="Full name" required /></label>
          <label className="lx-field"><Icon name="mail" /><input type="email" name="email" placeholder="Email address" required /></label>
          <label className="lx-field"><Icon name="call" /><input type="tel" name="phone" placeholder="Phone number (+974 …)" required /></label>
          <button type="submit" className="lx-btn lx-btn--gold lx-btn--block">{button} <Icon name="arrow_forward" /></button>
          <p className="lx-form__note"><Icon name="lock" /> Your details stay private. No obligation.</p>
        </form>
      )}
      {showTrust && (
        <div className="lp-trust">
          <div className="lp-trust__faces">
            {portraits.map((p, i) => <img key={i} src={p} alt="" loading="lazy" />)}
          </div>
          <div>
            <strong>130K+</strong>
            <span>Customer reviews</span>
          </div>
          <div className="lp-trust__stars">{[0, 1, 2, 3, 4].map(i => <Icon key={i} name="star" />)}</div>
        </div>
      )}
    </aside>
  );
}

/* ---------- pinned card: rotating photo stack + CTA ---------- */
export function PinnedCard({ images, heading, note, facts = [], ctaText = 'Contact Our Visa Consultant', ctaTo = '/contact-us', secondary = true }) {
  const [pos, setPos] = useState([1, 2, 3]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let id;
    const start = () => { id = setInterval(() => setPos(p => p.map(x => (x === 3 ? 1 : x + 1))), 2400); };
    const onVis = () => { clearInterval(id); if (!document.hidden) start(); };
    start();
    document.addEventListener('visibilitychange', onVis);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  return (
    <aside className="lp-pin">
      <div className="lp-pin__card">
        <div className="lp-pin__glow" />
        <div className="lp-pin__stage">
          {images.slice(0, 3).map((src, i) => (
            <div key={i} className={`lp-pin__img lp-pin__img--${pos[i]}`}><img src={src} alt="" loading="lazy" /></div>
          ))}
        </div>
        <h4>{heading}</h4>
        {note && <p className="lp-pin__note">{note}</p>}
        {facts.length > 0 && (
          <ul className="lp-pin__facts">
            {facts.map((f, i) => (
              <li key={i}><Icon name={f.icon} /><span>{f.label}</span><strong>{f.value}</strong></li>
            ))}
          </ul>
        )}
        <Link to={ctaTo} className="lx-btn lx-btn--gold lx-btn--block">{ctaText} <Icon name="arrow_forward" /></Link>
        {secondary && (
          <a className="lp-pin__wa" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Chat on WhatsApp</a>
        )}
        <a className="lp-pin__phone" href={SITE.phoneHref}><Icon name="call" /> {SITE.phone}</a>
      </div>
    </aside>
  );
}

/* ---------- FAQ (same markup as the home page) ---------- */
export function Faq({ items, side }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="lx-faq__list reveal">
      {side}
      {items.map((f, i) => (
        <div key={i} className={`lx-faq__item ${open === i ? 'open' : ''}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{f.q}</span>
            <Icon name={open === i ? 'remove' : 'add'} />
          </button>
          <div className="lx-faq__a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

/* ---------- closing call-to-action band ---------- */
export function CtaBand({ eyebrow = 'Your move', title, text, image = img('travelPrimary', 2000), primary = { label: 'Book a free consultation', to: '/contact-us' }, info = true }) {
  return (
    <section className="lx-cta">
      <img className="lx-cta__bg" src={image} alt="" loading="lazy" />
      <div className="lx-cta__veil" />
      <div className="lx-container lx-cta__inner reveal">
        <span className="lx-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <div className="lx-hero__actions" style={{ justifyContent: 'center' }}>
          <Link to={primary.to} className="lx-btn lx-btn--gold">{primary.label} <Icon name="arrow_forward" /></Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> WhatsApp us</a>
        </div>
        {info && (
          <ul className="lx-cta__info">
            <li><Icon name="location_on" /> {SITE.address}</li>
            <li><Icon name="call" /> <a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li><Icon name="mail" /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="schedule" /> {SITE.hours}</li>
          </ul>
        )}
      </div>
    </section>
  );
}

/** Hero titles should emphasise at most two words; this picks the final
 * `n` words of a plain string and wraps just those in <em>. */
export function emphasizeTail(raw, n = 2) {
  const words = String(raw).trim().split(/\s+/).filter(Boolean);
  if (words.length <= n) return <>{words.join(' ')}</>;
  const tail = words.slice(-n).join(' ');
  const head = words.slice(0, -n).join(' ');
  return <>{head} <em>{tail}</em></>;
}

export const SectionHead = ({ eyebrow, children, text, split = false, className = '' }) => (
  <header className={`lx-head ${split ? 'lx-head--split' : ''} ${className} reveal`}>
    <div>
      <span className="lx-eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
    </div>
    {text && <p>{text}</p>}
  </header>
);
