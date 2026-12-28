import { Link, useParams } from 'react-router-dom';
import { workInEurope } from '../../data/destinations';
import { travelImages, img } from '../../data/site';
import { Icon, useLpFx, PageHero, LeadForm, PinnedCard, Faq, CtaBand, emphasizeTail } from '../../components/lp';

const big = (u) => u.replace(/w=\d+/, 'w=2000');
const small = (u) => u.replace(/w=\d+/, 'w=500');

const recruitSteps = [
  { num: '01', title: 'Apply online', desc: 'Choose your trade and country and upload your CV.' },
  { num: '02', title: 'Screening call', desc: 'We check your experience, documents and English.' },
  { num: '03', title: 'Skills proof', desc: 'Some roles need a short working video or a trade test.' },
  { num: '04', title: 'Employer selection', desc: 'The employer reviews your profile and confirms the offer.' },
  { num: '05', title: 'Contract and work permit', desc: 'You sign the contract; the employer applies for your work permit.' },
  { num: '06', title: 'Visa and travel', desc: 'We prepare your visa file and brief you before departure.' },
];

export default function WorkCountryPage() {
  const { slug } = useParams();
  const job = workInEurope.find(j => j.slug === slug);
  const ref = useLpFx([slug]);

  if (!job) {
    return (
      <div ref={ref} className="lx lp-page">
        <PageHero compact eyebrow="Work in Europe" title={<>Page <em>not found</em></>} lead="We could not find that country."
          actions={<Link to="/work-in-europe" className="lx-btn lx-btn--gold">Back to jobs <Icon name="arrow_forward" /></Link>} />
      </div>
    );
  }

  const salaryIsFigure = /[€$]/.test(job.salary);
  const facts = [
    { icon: 'work', k: 'Openings', v: job.openings },
    { icon: 'payments', k: 'Monthly salary', v: salaryIsFigure ? `${job.salary} a month` : job.salary },
    { icon: 'groups', k: 'Who can apply', v: job.whoCanApply },
    ...(job.processingTime ? [{ icon: 'schedule', k: 'Processing', v: job.processingTime }] : []),
  ];
  const pinFacts = [
    { icon: 'work', label: 'Openings', value: job.openings },
    ...(salaryIsFigure && job.salary.length < 16 ? [{ icon: 'payments', label: 'Salary', value: `${job.salary}/mo` }] : []),
    ...(job.processingTime ? [{ icon: 'schedule', label: 'Processing', value: job.processingTime }] : []),
  ];
  const faq = [
    ...job.faq,
    { q: 'Is any job guaranteed?', a: 'No job is final until you sign a contract with the employer. We only list real employers, with the salary stated in writing.' },
  ];


  return (
    <div ref={ref} className="lx lp-page">
      <PageHero
        eyebrow="Work in Europe"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Work in Europe', to: '/work-in-europe' }, { label: job.name.replace('Jobs in ', '') }]}
        title={emphasizeTail(job.h1, 2)}
        lead={job.intro}
        image={big(job.image)}
        actions={<>
          <Link to="/recruitment" className="lx-btn lx-btn--gold">{job.cta} <Icon name="arrow_forward" /></Link>
          <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> WhatsApp</a>
        </>}
        aside={<LeadForm context={`Work in Europe — ${job.name}`} title="Ask about this job" sub="Leave your details and a recruitment consultant will call you back." />}
      />

      <div className="lp-facts lx-container">
        <div className="lp-facts__grid reveal">
          {facts.map((f, i) => (
            <div key={i} className="lp-fact"><Icon name={f.icon} /><div><span className="lp-fact__k">{f.k}</span><strong>{f.v}</strong></div></div>
          ))}
        </div>
      </div>

      <section className="lp-body">
        <div className="lx-container lp-split">
          <div className="lp-flow">
            {job.draftNotice && (
              <div className="lp-draft"><Icon name="warning" /><div><strong>Draft — not for publication:</strong> {job.draftNotice}</div></div>
            )}

            {((job.included || []).length > 0 || job.price) && (
            <section className="lp-block">
              <span className="lx-eyebrow">What is included</span>
              <h2>Your package, <em>in writing</em></h2>
              {(job.included || []).length > 0 && (
              <div className="lp-incl reveal-group">
                <div>
                  <h4>Included</h4>
                  <ul>{job.included.map((x, i) => <li key={i}><Icon name="check_circle" />{x}</li>)}</ul>
                </div>
                <div className="lp-incl__no">
                  <h4>Not included</h4>
                  <ul>{(job.notIncluded || []).map((x, i) => <li key={i}><Icon name="cancel" />{x}</li>)}</ul>
                </div>
              </div>)}
              {job.price && (
                <div className="lp-price reveal">
                  <div><small>Package price</small><strong>{job.price}</strong></div>
                  {job.priceNote && <p>{job.priceNote}</p>}
                </div>
              )}
            </section>
            )}

            {job.trades.length > 0 && (
              <section className="lp-block">
                <span className="lx-eyebrow">Open roles</span>
                <h2>Trades we are <em>hiring</em></h2>
                <div className="lp-trades reveal-group">
                  {job.trades.map((t, i) => (
                    <div key={i} className="lp-trade"><span>{t.name}</span><b>{t.salary}</b></div>
                  ))}
                </div>
              </section>
            )}

            <section className="lp-block">
              <span className="lx-eyebrow">How it works</span>
              <h2>From application to <em>arrival</em></h2>
              <div className="lp-tl reveal-group">
                {recruitSteps.map(s => (
                  <div key={s.num} className="lp-tl__item">
                    <span className="lp-tl__num">{s.num}</span>
                    <div><h4>{s.title}</h4><p>{s.desc}</p></div>
                  </div>
                ))}
              </div>
            </section>

            <section className="lp-block">
              <span className="lx-eyebrow">FAQ</span>
              <h2>Questions &amp; <em>answers</em></h2>
              <Faq items={faq} />
            </section>
          </div>

          <PinnedCard
            images={[small(job.image), img('travelPrimary', 500), travelImages[1]]}
            heading={<>Ready to start <em>working abroad?</em></>}
            note={job.cta}
            facts={pinFacts}
            ctaText="Apply now"
            ctaTo="/recruitment"
          />
        </div>
      </section>

      <CtaBand title={<>Your next job could be <em>in Europe.</em></>} text="Apply in 5 minutes. A recruitment consultant will review your profile." primary={{ label: 'Apply now', to: '/recruitment' }} />
    </div>
  );
}
