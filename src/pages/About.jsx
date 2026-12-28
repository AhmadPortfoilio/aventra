import { Link } from 'react-router-dom';
import { Icon, useLpFx, PageHero, CtaBand, SectionHead, Counter } from '../components/lp';
import { img } from '../data/site';

const values = [
  { icon: 'receipt_long', title: 'Transparency', desc: 'No hidden fees, no surprises. You see the full cost and timeline before you commit.' },
  { icon: 'support_agent', title: 'Personal Attention', desc: 'Your case is handled by a named consultant who answers your calls, not a call centre.' },
  { icon: 'workspace_premium', title: 'Results', desc: 'We measure ourselves by visas granted and families reunited, not files opened.' },
  { icon: 'balance', title: 'Ethical Practice', desc: 'We follow immigration rules to the letter and never promise what we cannot deliver.' },
];
const milestones = [
  { year: '2019', text: 'Founded in Doha, Qatar, with a focus on visit visas for the Gulf community.' },
  { year: '2020', text: 'Expanded into European work-visa recruitment for skilled tradespeople.' },
  { year: '2022', text: 'Launched immigration residency programs for Portugal, Croatia and Montenegro.' },
  { year: '2024', text: 'Serving clients from 30+ nationalities with a team of 15+ consultants.' },
];
const numbers = [
  { n: 5, s: '+', label: 'Years in business', icon: 'history' },
  { n: 30, s: '+', label: 'Nationalities served', icon: 'public' },
  { n: 15, s: '+', label: 'Team members', icon: 'groups' },
  { n: 7, s: '', label: 'Destination countries', icon: 'flag' },
];

export default function About() {
  const ref = useLpFx();
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero compact eyebrow="About us" crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        title={<>Aventra Consultancy <em>&amp; Services</em></>}
        lead="A Doha-based consultancy helping families visit, work and live abroad since 2019."
        image={img('travelPrimary', 2000)} />

      <section className="lx-section lx-portugal">
        <div className="lx-container lx-portugal__grid">
          <div className="lx-portugal__media reveal">
            <div className="lx-arch lx-arch--lg"><img src={img('travelArchitecture', 1000)} alt="The Aventra team" loading="lazy" /></div>
            <div className="lx-float"><Icon name="verified" /><div><strong>Since 2019</strong><span>Founded in Doha, Qatar</span></div></div>
          </div>
          <div className="lx-portugal__text">
            <span className="lx-eyebrow reveal">Our story</span>
            <h2 className="reveal">Built on trust, <em>driven by results</em></h2>
            <p className="reveal">Aventra started with a simple idea: immigration should be straightforward. Too many people were paying too much for too little — unclear timelines, hidden fees, and consultants who disappeared after the deposit cleared.</p>
            <p className="reveal" style={{ marginTop: 18 }}>We built Aventra to be different. Every client gets a named consultant, a clear fee schedule, and honest advice — including when a program is not right for them. Five years on, we serve clients from 30+ nationalities across tourist visas, European work permits and residency programs.</p>
            <div className="lx-hero__actions reveal"><Link to="/contact-us" className="lx-btn lx-btn--gold">Meet a consultant <Icon name="arrow_forward" /></Link></div>
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--ivory lx-why">
        <div className="lx-container">
          <SectionHead eyebrow="Our values">What we <em>stand for</em></SectionHead>
          <div className="lx-why__grid lp-two reveal-group">
            {values.map(v => (
              <article key={v.title} className="lx-why__card">
                <span className="lx-why__icon"><Icon name={v.icon} /></span>
                <h4>{v.title}</h4><p>{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--dark lp-numbers">
        <div className="lx-marble" />
        <div className="lx-container" style={{ position: 'relative' }}>
          <SectionHead eyebrow="Numbers">Aventra <em>at a glance</em></SectionHead>
          <div className="lx-stats__grid reveal">
            {numbers.map(n => (
              <div key={n.label} className="lx-stats__item">
                <Icon name={n.icon} /><div><strong><Counter n={n.n} suffix={n.s} /></strong><span>{n.label}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section">
        <div className="lx-container">
          <SectionHead eyebrow="Timeline">Our <em>journey</em></SectionHead>
          <div className="lp-journey reveal-group">
            {milestones.map(m => (
              <div key={m.year} className="lp-journey__item">
                <span className="lp-journey__year">{m.year}</span><span className="lp-journey__dot" />
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={<>Ready to start <em>your journey?</em></>} text="Book a free consultation and let us find the right path for you." />
    </div>
  );
}
