import { Link } from 'react-router-dom';
import { workInEurope } from '../../data/destinations';
import { img } from '../../data/site';
import { Icon, useLpFx, PageHero, Faq, CtaBand, SectionHead, Counter } from '../../components/lp';

const recruitSteps = [
  { icon: 'edit_note', title: 'Apply online', desc: 'Choose your trade and country and upload your CV.' },
  { icon: 'call', title: 'Screening call', desc: 'We check your experience, documents and English.' },
  { icon: 'videocam', title: 'Skills proof', desc: 'Some roles need a short working video or a trade test.' },
  { icon: 'handshake', title: 'Employer selection', desc: 'The employer reviews your profile and confirms the offer.' },
  { icon: 'draw', title: 'Contract and work permit', desc: 'You sign the contract; the employer applies for your work permit.' },
  { icon: 'flight_takeoff', title: 'Visa and travel', desc: 'We prepare your visa file and brief you before departure.' },
];

const promise = [
  { icon: 'verified', title: 'Real employers only', desc: 'With the salary stated in writing.' },
  { icon: 'gavel', title: 'No job is final', desc: 'Until you sign a contract with the employer.' },
  { icon: 'receipt_long', title: 'Transparent fees', desc: 'You get a receipt for every payment.' },
];

const faqItems = [
  { q: 'Can I apply from Pakistan?', a: "Yes, for Portugal D1 and Malta. Croatia, Bosnia, Montenegro and Moldova currently accept the nationalities shown on each page." },
  { q: 'Are accommodation and food included?', a: "It depends on the employer. Each country page lists what's included." },
  { q: 'How long does it take?', a: 'Most work permits take 3-6 months from employer selection to travel.' },
];

const stats = [
  { n: 295, suffix: '', label: 'Current openings', icon: 'work' },
  { n: 7, suffix: '', label: 'Countries', icon: 'public' },
  { n: 3000, suffix: '', label: 'Salaries up to (€)', icon: 'euro' },
  { n: 100, suffix: '%', label: 'Signed contracts', icon: 'draw' },
];

const salaryText = (s) => (/[€$]/.test(s) ? `${s}/mo` : s);

export default function WorkInEuropeHub() {
  const ref = useLpFx();
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero
        eyebrow="Work in Europe"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Work in Europe' }]}
        title={<>Work in Europe with a <em>real contract.</em></>}
        lead="We recruit for employers in seven European countries, in construction, transport, factories, hotels, care and office work. Every role has a stated salary and a signed contract before you travel."
        image={img('europePrimary', 2000)}
        actions={<>
          <Link to="/recruitment" className="lx-btn lx-btn--gold">Apply now <Icon name="arrow_forward" /></Link>
          <a href="#countries" className="lx-btn lx-btn--ghost">Find jobs by country</a>
        </>}
      />

      <section className="lx-stats lx-container">
        <div className="lx-stats__grid reveal">
          {stats.map((s) => (
            <div key={s.label} className="lx-stats__item">
              <Icon name={s.icon} />
              <div><strong><Counter n={s.n} suffix={s.suffix} /></strong><span>{s.label}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-section" id="countries">
        <div className="lx-container">
          <SectionHead eyebrow="Choose a country" split text="Each page lists salaries, who can apply, what is included and the trades we are hiring.">
            Where do you want <em>to work?</em>
          </SectionHead>
          <div className="lp-dgrid reveal-group">
            {workInEurope.map(job => (
              <Link key={job.slug} to={`/work-in-europe/${job.slug}`} className="lp-dcard">
                <div className="lp-dcard__arch">
                  <img src={job.image.replace(/w=\d+/, 'w=600')} alt={job.name} loading="lazy" />
                  <span className="lp-dcard__flag"><i>{job.flag}</i>{job.openings === 'Various' ? 'Open roles' : `${job.openings} openings`}</span>
                </div>
                <div className="lp-dcard__body">
                  <h3>{job.name}</h3>
                  <div className="lp-dcard__meta"><span>{salaryText(job.salary)}</span></div>
                  <span className="lx-link">View jobs <Icon name="arrow_right_alt" /></span>
                </div>
              </Link>
            ))}
            <Link to="/recruitment" className="lp-dcard lp-dcard--cta">
              <Icon name="badge" />
              <h3>Found your trade?</h3>
              <p>Apply in 5 minutes.</p>
              <span className="lx-btn lx-btn--gold">Apply now <Icon name="arrow_forward" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="lx-section lx-process">
        <div className="lx-process__bg"><img className="parallax" src={img('travelPrimary', 2000)} alt="" loading="lazy" /></div>
        <div className="lx-process__veil" />
        <div className="lx-container lx-process__inner">
          <header className="lx-head reveal">
            <span className="lx-eyebrow">How it works</span>
            <h2>How <em>recruitment</em> works</h2>
          </header>
          <div className="lx-steps lp-steps--six reveal-group">
            {recruitSteps.map((s, i) => (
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

      <section className="lx-section lx-section--ivory lx-why">
        <div className="lx-container">
          <SectionHead eyebrow="Our promise">Our promise to <em>job seekers</em></SectionHead>
          <div className="lx-why__grid reveal-group">
            {promise.map(p => (
              <article key={p.title} className="lx-why__card">
                <span className="lx-why__icon"><Icon name={p.icon} /></span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section lx-faq">
        <div className="lx-container lx-faq__grid">
          <div className="lx-faq__side reveal">
            <span className="lx-eyebrow">FAQ</span>
            <h2>Questions &amp; <em>answers</em></h2>
            <p>What workers ask us before they apply.</p>
            <div className="lx-arch lx-arch--sm"><img src={img('europeCoast', 800)} alt="Recruitment consultants" loading="lazy" /></div>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>

      <CtaBand title={<>Found <em>your trade?</em></>} text="Apply in 5 minutes." primary={{ label: 'Apply now', to: '/recruitment' }} image={img('travelPrimary', 2000)} />
    </div>
  );
}
