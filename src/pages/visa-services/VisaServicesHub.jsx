import { useState } from 'react';
import { Link } from 'react-router-dom';
import { touristVisas } from '../../data/destinations';
import { zoiiContent } from '../../data/zoiiVisas';
import { img } from '../../data/site';
import { Icon, useLpFx, PageHero, Faq, CtaBand, SectionHead } from '../../components/lp';

const nationalityOptions = ['Pakistani', 'Indian', 'Filipino', 'Sri Lankan', 'Nepali', 'Egyptian', 'Qatari', 'Other'];

const hubFaq = [
  { q: 'How early should I apply?', a: 'Schengen, UK and USA visas need the most time, so start 6-8 weeks before travel. UAE and Turkiye e-visas are usually much faster.' },
  { q: 'Can you help if I was refused before?', a: 'Yes. We review the refusal reason and strengthen your new application.' },
  { q: 'Do you pay the embassy fee for me?', a: 'Government and visa-centre fees are paid separately from our service fee. We tell you both before you start.' },
  { q: 'Can Aventra guarantee a visa?', a: 'No. The embassy or immigration authority makes the final decision. We make sure your application is complete, accurate and well prepared.' },
];

const whatWeDo = [
  { icon: 'fact_check', text: 'Eligibility check for your nationality and residence' },
  { icon: 'checklist', text: 'Personal document checklist' },
  { icon: 'edit_calendar', text: 'Form filling and appointment booking' },
  { icon: 'flight', text: 'Flight and hotel reservations for your application' },
  { icon: 'health_and_safety', text: 'Travel insurance where required' },
  { icon: 'find_in_page', text: 'File review before submission' },
  { icon: 'notifications_active', text: 'Updates until your passport is returned' },
];

const steps = [
  { icon: 'edit_note', title: 'Share your travel plan', desc: 'Tell us where and when you want to travel.' },
  { icon: 'checklist', title: 'Get your checklist', desc: 'We send your exact document list.' },
  { icon: 'description', title: 'We prepare and submit', desc: 'We fill forms, book appointments and submit.' },
  { icon: 'flight_land', title: 'Collect your visa', desc: 'We track the status and let you know.' },
];

const procTime = (v) => {
  const z = zoiiContent[v.slug]?.facts?.find(f => f.label === 'Processing Time');
  if (z) return z.value;
  return v.quickFacts?.find(f => f.label === 'Processing Time')?.value;
};

export default function TouristHub() {
  const ref = useLpFx();
  const [destSlug, setDestSlug] = useState('');
  const [nationality, setNationality] = useState('');
  const selected = touristVisas.find(v => v.slug === destSlug);
  const ready = Boolean(destSlug && nationality);
  const waHref = ready
    ? `https://wa.me/97431104888?text=${encodeURIComponent(`Hi Aventra, I'm a ${nationality} national and I'd like to check my eligibility for a ${selected.name}.`)}`
    : undefined;

  return (
    <div ref={ref} className="lx lp-page">
      <PageHero
        eyebrow="Tourist Visas"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Tourist Visas' }]}
        title={<>Tourist visas <em>made simple.</em></>}
        lead="Seven destinations, one team. We check your eligibility, prepare your documents and book your appointment, so you can focus on the trip."
        image={img('workplace', 2000)}
        actions={<>
          <a href="#check" className="lx-btn lx-btn--gold">Check my eligibility <Icon name="arrow_forward" /></a>
          <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> Chat on WhatsApp</a>
        </>}
      />

      <section className="lx-section">
        <div className="lx-container">
          <SectionHead eyebrow="Destinations" split text="Pick a destination to see processing times, document lists and a step-by-step plan.">
            Choose your <em>destination</em>
          </SectionHead>
          <div className="lp-dgrid reveal-group">
            {touristVisas.map(v => (
              <Link key={v.slug} to={`/visa-services/${v.slug}`} className="lp-dcard">
                <div className="lp-dcard__arch">
                  <img src={v.image.replace(/w=\d+/, 'w=600')} alt={v.name} loading="lazy" />
                  <span className="lp-dcard__flag"><i>{v.flag}</i>{v.shortName}</span>
                </div>
                <div className="lp-dcard__body">
                  <h3>{v.name}</h3>
                  <p>{v.tagline}</p>
                  {procTime(v) && <div className="lp-dcard__meta"><span>{procTime(v)}</span></div>}
                  <span className="lx-link">View details <Icon name="arrow_right_alt" /></span>
                </div>
              </Link>
            ))}
            <Link to="/contact-us" className="lp-dcard lp-dcard--cta">
              <Icon name="support_agent" />
              <h3>Not sure where to start?</h3>
              <p>Tell us your plans and a consultant will recommend the right visa.</p>
              <span className="lx-btn lx-btn--gold">Talk to us <Icon name="arrow_forward" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--dark lp-checker" id="check">
        <div className="lx-marble" />
        <div className="lx-container lp-checker__grid">
          <div className="reveal">
            <span className="lx-eyebrow">Eligibility</span>
            <h2>Do you need a visa <em>at all?</em></h2>
            <p>Some residents can travel visa-free or get a visa on arrival. Tell us your nationality and destination and we will check before you spend a riyal.</p>
          </div>
          <div className="lp-checker__form reveal">
            <span className="lx-eyebrow">Free check</span>
            <h3>Check my eligibility</h3>
            <label className="lx-field">
              <Icon name="location_on" />
              <select value={destSlug} onChange={(e) => setDestSlug(e.target.value)} required>
                <option value="" disabled>Destination</option>
                {touristVisas.map(v => <option key={v.slug} value={v.slug}>{v.shortName}</option>)}
              </select>
              <Icon name="expand_more" className="lx-field__chev" />
            </label>
            <label className="lx-field">
              <Icon name="public" />
              <select value={nationality} onChange={(e) => setNationality(e.target.value)} required>
                <option value="" disabled>Your nationality</option>
                {nationalityOptions.map(n => <option key={n}>{n}</option>)}
              </select>
              <Icon name="expand_more" className="lx-field__chev" />
            </label>
            {ready
              ? <a href={waHref} target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--gold lx-btn--block"><Icon name="chat" /> Check on WhatsApp</a>
              : <button className="lx-btn lx-btn--gold lx-btn--block" disabled>Select both to continue <Icon name="arrow_forward" /></button>}
          </div>
        </div>
      </section>

      <section className="lx-section lx-portugal">
        <div className="lx-container lx-portugal__grid">
          <div className="lx-portugal__media reveal">
            <div className="lx-arch lx-arch--lg"><img src={img('europeCoast', 1000)} alt="Aeroplane wing at sunrise" loading="lazy" /></div>
            <div className="lx-float"><Icon name="verified" /><div><strong>Reviewed first</strong><span>Every file, before it is sent</span></div></div>
          </div>
          <div className="lx-portugal__text">
            <span className="lx-eyebrow reveal">What we do</span>
            <h2 className="reveal">Everything between <em>“I want to go”</em> and the stamp</h2>
            <p className="reveal">Your consultant handles the paperwork and the booking, and tells you the cost before you commit.</p>
            <ul className="lp-ilist lp-ilist--stack reveal-group">
              {whatWeDo.map(w => <li key={w.text}><Icon name={w.icon} />{w.text}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="lx-section lx-process">
        <div className="lx-process__bg"><img className="parallax" src={img('europeCoast', 2000)} alt="" loading="lazy" /></div>
        <div className="lx-process__veil" />
        <div className="lx-container lx-process__inner">
          <header className="lx-head reveal">
            <span className="lx-eyebrow">How it works</span>
            <h2>Four steps from <em>plan</em> to passport</h2>
          </header>
          <div className="lx-steps reveal-group">
            {steps.map((s, i) => (
              <div key={s.title} className="lx-step">
                <span className="lx-step__num">0{i + 1}</span>
                <span className="lx-step__icon"><Icon name={s.icon} /></span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section lx-faq">
        <div className="lx-container lx-faq__grid">
          <div className="lx-faq__side reveal">
            <span className="lx-eyebrow">FAQ</span>
            <h2>Before you <em>apply</em></h2>
            <p>Quick answers to what travellers ask us most.</p>
            <div className="lx-arch lx-arch--sm"><img src={img('travelArchitecture', 800)} alt="Aventra consultants" loading="lazy" /></div>
          </div>
          <Faq items={hubFaq} />
        </div>
      </section>

      <CtaBand title={<>Ready to plan <em>your trip?</em></>} text="Book a free call and get a clear plan for your visa." />
    </div>
  );
}
