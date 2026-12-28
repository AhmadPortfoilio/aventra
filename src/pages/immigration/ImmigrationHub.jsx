import { Link } from 'react-router-dom';
import { immigration } from '../../data/destinations';
import { img } from '../../data/site';
import { Icon, useLpFx, PageHero, Faq, CtaBand, SectionHead } from '../../components/lp';

const whyEurope = [
  { icon: 'family_restroom', text: 'Live and work legally, with your family beside you' },
  { icon: 'travel_explore', text: 'Travel to other Schengen countries for short visits (Portugal and Croatia)' },
  { icon: 'school', text: 'Access to European schools and healthcare' },
  { icon: 'trending_up', text: 'A long-term path to permanent residence' },
];

const faqItems = [
  { q: 'Which program is right for me?', a: 'If you have a job offer, D1. If you run a business or freelance, D2. If you work remotely for a company abroad, D8. We confirm this on the call.' },
  { q: 'Can I bring my spouse and children?', a: 'Yes, in most programs. Timing depends on the program; see the comparison table.' },
  { q: 'Do I have to live there full time?', a: "Portugal expects you to spend most of the year there to keep and renew the permit. We explain each country's stay rules." },
];

const compare = [
  ['Portugal D1', 'Workers with a job offer', 'Employment contract with a Portuguese employer', 'Usually after 2 years of residence', 'Down payment PKR 5-10 lakh'],
  ['Portugal D2', 'Business owners and freelancers', 'Business plan or service contracts, and funds to live on', 'Can be included', 'QAR 35,000'],
  ['Portugal D8', 'Remote employees and freelancers', '€3,680+ a month from work outside Portugal', 'Spouse and children can accompany', 'QAR 35,000'],
  ['Croatia Residency', 'Confirm route', 'Confirm requirement', 'Confirm family rule', 'Confirm fee'],
  ['Montenegro Residency', 'Confirm route', 'Confirm requirement', 'Confirm family rule', 'Confirm fee'],
];

export default function ImmigrationHub() {
  const ref = useLpFx();
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero
        eyebrow="Immigration"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Immigration' }]}
        title={<>Live in Europe with <em>your family.</em></>}
        lead="Residency programs for entrepreneurs, remote workers and professionals, from your first consultation to your residence card."
        image={img('europePrimary', 2000)}
        actions={<>
          <a href="#compare" className="lx-btn lx-btn--gold">Compare programs <Icon name="arrow_forward" /></a>
          <Link to="/contact-us" className="lx-btn lx-btn--ghost">Book a free consultation</Link>
        </>}
      />

      <section className="lx-section">
        <div className="lx-container">
          <SectionHead eyebrow="Programs" split text="Four residency routes, each with its own requirements, timeline and fee.">
            Choose your <em>path</em>
          </SectionHead>
          <div className="lp-dgrid reveal-group">
            {immigration.map(p => (
              <Link key={p.slug} to={`/immigration/${p.slug}`} className="lp-dcard">
                <div className="lp-dcard__arch">
                  <img src={p.image.replace(/w=\d+/, 'w=600')} alt={p.name} loading="lazy" />
                  <span className="lp-dcard__flag"><i>{p.flag}</i>Residency</span>
                </div>
                <div className="lp-dcard__body">
                  <h3>{p.name}</h3>
                  <p>{p.intro.length > 120 ? `${p.intro.slice(0, 117).trim()}…` : p.intro}</p>
                  <span className="lx-link">Explore <Icon name="arrow_right_alt" /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="lp-callout reveal" style={{ marginTop: 72 }}>
            <span className="lx-eyebrow">Looking for a job in Portugal?</span>
            <h3>The D1 Work Visa starts with a <em>job offer.</em></h3>
            <p>It sits under Work in Europe — see salary, accommodation and the full process.</p>
            <Link to="/work-in-europe/portugal-d1-work-visa" className="lx-btn lx-btn--gold">See the D1 Work Visa <Icon name="arrow_forward" /></Link>
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--ivory lx-portugal">
        <div className="lx-container lx-portugal__grid">
          <div className="lx-portugal__media reveal">
            <div className="lx-arch lx-arch--lg"><img src={img('travelPrimary', 1000)} alt="Family in Europe" loading="lazy" /></div>
            <div className="lx-float"><Icon name="verified" /><div><strong>Path to permanence</strong><span>Renewable permits, family included</span></div></div>
          </div>
          <div className="lx-portugal__text">
            <span className="lx-eyebrow reveal">Why Europe</span>
            <h2 className="reveal">Why move to <em>Europe?</em></h2>
            <ul className="lp-ilist lp-ilist--stack reveal-group">
              {whyEurope.map(w => <li key={w.text}><Icon name={w.icon} />{w.text}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="lx-section" id="compare">
        <div className="lx-container">
          <SectionHead eyebrow="Compare">Compare <em>programs</em></SectionHead>
          <div className="lp-tablewrap reveal" style={{ marginTop: 0 }}>
            <table className="lp-table" style={{ minWidth: 820 }}>
              <thead><tr><th>Program</th><th>Best for</th><th>Main requirement</th><th>Family</th><th>Aventra fee</th></tr></thead>
              <tbody>{compare.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--ivory lx-faq">
        <div className="lx-container lx-faq__grid">
          <div className="lx-faq__side reveal">
            <span className="lx-eyebrow">FAQ</span>
            <h2>Common questions, <em>clear answers</em></h2>
            <div className="lx-arch lx-arch--sm"><img src={img('travelArchitecture', 800)} alt="Aventra consultants" loading="lazy" /></div>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>

      <CtaBand title={<>Ready to <em>move?</em></>} text="Book a free consultation and get a clear plan for your residency." />
    </div>
  );
}
