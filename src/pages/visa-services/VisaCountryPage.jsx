import { Link, useParams } from 'react-router-dom';
import { touristVisas } from '../../data/destinations';
import { zoiiContent } from '../../data/zoiiVisas';
import { travelImages } from '../../data/site';
import { Icon, useLpFx, PageHero, LeadForm, PinnedCard, Faq, CtaBand, emphasizeTail } from '../../components/lp';

const norm = (s = '') => s.replace(/\s+/g, ' ').trim();
const big = (url) => url.replace(/w=\d+/, 'w=2000');
const small = (url) => url.replace(/w=\d+/, 'w=500');

const factIcon = { 'Processing Time': 'schedule', 'Visa Validity': 'verified_user', 'Visa Type': 'confirmation_number', 'Stay Duration': 'event_available' };

function typeIcon(t) {
  const s = t.toLowerCase();
  if (s.includes('student')) return 'school';
  if (s.includes('business')) return 'business_center';
  if (s.includes('employment')) return 'work';
  if (s.includes('family')) return 'family_restroom';
  if (s.includes('single')) return 'looks_one';
  if (s.includes('multiple')) return 'repeat';
  return 'beach_access';
}

function docIcon(t) {
  const s = t.toLowerCase();
  if (s.includes('photo')) return 'photo_camera';
  if (s.includes('passport')) return 'badge';
  if (s.includes('qid') || s.includes('residen') || s.includes('proof of legal')) return 'id_card';
  if (s.includes('bank') || s.includes('financ')) return 'account_balance';
  if (s.includes('salary') || s.includes('income')) return 'payments';
  if (s.includes('noc') || s.includes('employ') || s.includes('business')) return 'work';
  if (s.includes('flight') || s.includes('itinerary') || s.includes('ticket')) return 'flight';
  if (s.includes('hotel') || s.includes('accommodation')) return 'hotel';
  if (s.includes('insurance')) return 'health_and_safety';
  if (s.includes('invitation')) return 'mail';
  if (s.includes('appointment')) return 'event';
  if (s.includes('medical')) return 'medical_services';
  if (s.includes('police')) return 'local_police';
  if (s.includes('university') || s.includes('admission')) return 'school';
  if (s.includes('application') || s.includes('ds-160') || s.includes('form')) return 'description';
  return 'task_alt';
}

// Hero titles should only emphasise two words.
const splitTitle = (raw) => emphasizeTail(norm(raw), 2);

const defaultWhy = ['Experienced Visa Consultants', 'Personalized Document Checklist', 'Application Review Before Submission', 'Fast & Professional Assistance', 'Transparent Guidance Throughout the Process', 'Dedicated Customer Support'];

const fallbackSteps = [
  { num: '01', title: 'Share your travel plan', desc: 'Tell us where and when you want to travel.' },
  { num: '02', title: 'Get your checklist', desc: 'We send your exact document list.' },
  { num: '03', title: 'We prepare and submit', desc: 'We fill forms, book appointments and submit.' },
  { num: '04', title: 'Collect your visa', desc: 'We track the status and let you know.' },
];

const Eyebrow = ({ children }) => <span className="lx-eyebrow">{children}</span>;

export default function VisaCountryPage() {
  const { slug } = useParams();
  const visa = touristVisas.find(v => v.slug === slug);
  const ref = useLpFx([slug]);

  if (!visa) {
    return (
      <div ref={ref} className="lx lp-page">
        <PageHero compact eyebrow="Tourist Visas" title={<>Page <em>not found</em></>} lead="We could not find that destination."
          actions={<Link to="/visa-services" className="lx-btn lx-btn--gold">Back to tourist visas <Icon name="arrow_forward" /></Link>} />
      </div>
    );
  }

  const z = zoiiContent[slug];
  const facts = (z?.facts?.length ? z.facts : (visa.quickFacts || []).map(f => ({ label: f.label, value: f.value })));
  const heroTitle = z ? z.title : visa.h1;
  const lead = z ? z.intro : visa.intro;
  const pinFacts = facts
    .filter(f => f.value.length <= 30)
    .slice(0, 3)
    .map(f => ({ icon: factIcon[f.label] || 'check_circle', label: f.label, value: f.value }));

  const faq = [
    ...visa.faq,
    { q: 'How long does the process take?', a: 'It depends on the visa category, application volume and your individual circumstances. The estimate for this visa is shown at the top of the page, and your consultant will confirm it for your case.' },
    { q: 'Which documents will I need?', a: `Your consultant prepares a personalised checklist for your visa category and nationality. ${z ? `Typically this includes ${z.requirements.rows.slice(0, 4).map(r => r.doc.replace(/\s*\(.*\)/, '').toLowerCase()).join(', ')} and more.` : 'We review every page before it is submitted.'}` },
    { q: 'Can Aventra guarantee my visa?', a: 'No. The final decision is always made by the embassy, consulate or immigration authority. Aventra provides professional guidance and application support, but cannot guarantee approval.' },
  ];

  const others = touristVisas.filter(v => v.slug !== slug).slice(0, 4);

  return (
    <div ref={ref} className="lx lp-page">
      <PageHero
        eyebrow="Tourist Visa"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Tourist Visas', to: '/visa-services' }, { label: visa.shortName }]}
        title={splitTitle(heroTitle)}
        lead={lead}
        image={big(visa.image)}
        actions={<>
          <Link to="/contact-us" className="lx-btn lx-btn--gold">Book free consultation <Icon name="arrow_forward" /></Link>
          <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> WhatsApp</a>
        </>}
        aside={<LeadForm context={`Tourist Visa — ${visa.name}`} sub="Whether you have questions about a visa application or need personalised guidance, our team is here to help you move forward with confidence." />}
      />

      {facts.length > 0 && (
        <div className="lp-facts lx-container">
          <div className="lp-facts__grid reveal">
            {facts.map((f, i) => (
              <div key={i} className="lp-fact">
                <Icon name={factIcon[f.label] || 'check_circle'} />
                <div><span className="lp-fact__k">{f.label}</span><strong>{f.value}</strong></div>
              </div>
            ))}
          </div>
        </div>
      )}

      <section className="lp-body">
        <div className="lx-container lp-split">
          <div className="lp-flow">

            {/* overview */}
            <section className="lp-block">
              <Eyebrow>Overview</Eyebrow>
              <h2>{z ? z.aboutTitle : `Apply for the ${visa.name} with expert guidance`}</h2>
              <div className="lp-prose reveal">
                {(z ? z.aboutParas : [visa.intro]).map((p, i) => <p key={i} className={i === 0 ? 'lp-lead' : ''}>{p}</p>)}
              </div>
            </section>

            {/* at a glance (UK) */}
            {z?.glance && (
              <section className="lp-block">
                <Eyebrow>At a glance</Eyebrow>
                <h2>{z.glance.title}</h2>
                <dl className="lp-glance reveal">
                  {z.glance.rows.map((r, i) => (
                    <div key={i} className="lp-glance__row"><dt>{r.label}</dt><dd>{r.value}</dd></div>
                  ))}
                </dl>
              </section>
            )}

            {/* why aventra */}
            <section className="lp-block">
              <Eyebrow>Why Aventra</Eyebrow>
              <h2>{z?.why?.title || `Why choose Aventra for your ${visa.shortName} visa?`}</h2>
              {(z?.why?.intro || []).map((p, i) => <p key={i} className="reveal">{p}</p>)}
              <ul className="lp-why reveal-group">
                {(z?.why?.items || defaultWhy).map((w, i) => (
                  <li key={i}><Icon name="check" />{w}</li>
                ))}
              </ul>
            </section>

            {/* types / options */}
            <section className="lp-block">
              <Eyebrow>Visa categories</Eyebrow>
              <h2>{z ? z.types.title : 'Your visa options'}</h2>
              {z ? (
                <>
                  <div className="lp-prose reveal">{z.types.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
                  <div className="lp-types reveal-group">
                    {z.types.cards.map((c, i) => (
                      <article key={i} className="lp-type">
                        <span className="lp-type__num">0{i + 1}</span>
                        <div className="lp-type__head">
                          <span className="lp-type__icon"><Icon name={typeIcon(c.title)} /></span>
                          <h3>{c.title}</h3>
                        </div>
                        {c.desc.map((p, k) => <p key={k}>{p}</p>)}
                        {c.best.length > 0 && (
                          <>
                            <div className="lp-best">Best for</div>
                            <div className="lp-chips">{c.best.map((b, k) => <span key={k} className="lp-chip">{b}</span>)}</div>
                          </>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <ul className="lp-why reveal-group">
                    {visa.visaOptions.map((o, i) => <li key={i}><Icon name={typeIcon(o)} />{o}</li>)}
                  </ul>
                  {visa.note && <div className="lp-note reveal"><Icon name="info" /><div><strong>Good to know</strong><p>{visa.note}</p></div></div>}
                </>
              )}
            </section>

            {/* single vs multiple entry (Schengen) */}
            {z?.entry && (
              <section className="lp-block">
                <Eyebrow>Entry type</Eyebrow>
                <h2>{z.entry.title}</h2>
                <div className="lp-prose reveal">{z.entry.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
                <div className="lp-pair reveal-group">
                  <div className="lp-pair__item"><Icon name="looks_one" /><h4>Single Entry Visa</h4>{z.entry.single.map((p, i) => <p key={i}>{p}</p>)}</div>
                  <div className="lp-pair__item"><Icon name="repeat" /><h4>Multiple Entry Visa</h4>{z.entry.multiple.map((p, i) => <p key={i}>{p}</p>)}</div>
                </div>
              </section>
            )}

            {/* which visa is right */}
            {z?.notsure && (
              <section className="lp-callout reveal">
                <span className="lx-eyebrow">Personal advice</span>
                <h3>{z.notsure.title}</h3>
                {z.notsure.paras.map((p, i) => <p key={i}>{p}</p>)}
                <Link to="/contact-us" className="lx-btn lx-btn--gold">Talk to a consultant <Icon name="arrow_forward" /></Link>
              </section>
            )}

            {/* comparison table (Qatar) */}
            {z?.compare && (
              <section className="lp-block">
                <Eyebrow>Side by side</Eyebrow>
                <h2>{z.compare.title}</h2>
                <div className="lp-tablewrap reveal">
                  <table className="lp-table">
                    <thead><tr>{z.compare.cols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
                    <tbody>
                      {z.compare.rows.map((r, i) => (
                        <tr key={i}>
                          {r.map((cell, k) => {
                            if (cell.includes('✅')) return <td key={k}><span className="lp-yes"><Icon name="check_circle" /> Yes</span></td>;
                            if (cell.includes('❌')) return <td key={k}><span className="lp-no"><Icon name="cancel" /> No</span></td>;
                            return <td key={k}>{cell}</td>;
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* requirements */}
            <section className="lp-block">
              <Eyebrow>Requirements</Eyebrow>
              <h2>{z ? z.requirements.title : 'What you need'}</h2>
              {z && <div className="lp-prose reveal">{z.requirements.intro.map((p, i) => <p key={i}>{p}</p>)}</div>}
              <div className="lp-docs reveal-group">
                {(z ? z.requirements.rows : visa.requirements.map(r => ({ doc: r, why: '' }))).map((r, i) => (
                  <div key={i} className="lp-doc">
                    <span className="lp-doc__icon"><Icon name={docIcon(r.doc)} /></span>
                    <div><h4>{r.doc}</h4>{r.why && <p>{r.why}</p>}</div>
                  </div>
                ))}
              </div>
              {z?.requirements.note.length > 0 && (
                <div className="lp-note reveal">
                  <Icon name="info" />
                  <div><strong>Please note</strong>{z.requirements.note.map((p, i) => <p key={i}>{p}</p>)}</div>
                </div>
              )}
            </section>

            {/* steps */}
            <section className="lp-block">
              <Eyebrow>How it works</Eyebrow>
              <h2>{z ? z.steps.title : 'Four simple steps'}</h2>
              {z && <div className="lp-prose reveal">{z.steps.intro.map((p, i) => <p key={i}>{p}</p>)}</div>}
              <div className="lp-tl reveal-group">
                {(z ? z.steps.steps : fallbackSteps).map((s, i) => (
                  <div key={i} className="lp-tl__item">
                    <span className="lp-tl__num">{s.num}</span>
                    <div><h4>{s.title}</h4><p>{s.desc}</p></div>
                  </div>
                ))}
              </div>
            </section>

            {/* refusal reasons + how we help (USA) */}
            {z?.refusal && (
              <>
                <section className="lp-block">
                  <Eyebrow>Avoid common mistakes</Eyebrow>
                  <h2>{z.refusal.title}</h2>
                  <div className="lp-prose reveal">{z.refusal.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
                  <div className="lp-reasons reveal-group">
                    {z.refusal.reasons.map((r, i) => (
                      <article key={i} className="lp-reason"><b>0{i + 1}</b><h4>{r.title}</h4><p>{r.desc}</p></article>
                    ))}
                  </div>
                </section>
                <section className="lp-callout reveal">
                  <span className="lx-eyebrow">Prepared, not promised</span>
                  <h3>{z.refusal.helpTitle}</h3>
                  {z.refusal.helpIntro.map((p, i) => <p key={i}>{p}</p>)}
                  <ul className="lp-check">
                    {z.refusal.helpList.map((h, i) => <li key={i}><Icon name="check_circle" />{h}</li>)}
                  </ul>
                  <div className="lp-important"><Icon name="gavel" /><p><strong>Important: </strong>{z.refusal.important}</p></div>
                </section>
              </>
            )}

            {/* faq */}
            <section className="lp-block">
              <Eyebrow>FAQ</Eyebrow>
              <h2>Frequently asked questions</h2>
              <Faq items={faq} />
            </section>
          </div>

          <PinnedCard
            images={[small(visa.image), travelImages[0], travelImages[1]]}
            heading={<>Ready to plan your <em>dream journey?</em></>}
            note={visa.cta}
            facts={pinFacts}
            ctaText="Contact Our Visa Consultant"
          />
        </div>
      </section>

      {/* more destinations */}
      <section className="lx-section lx-section--ivory">
        <div className="lx-container">
          <header className="lx-head lx-head--split reveal">
            <div><span className="lx-eyebrow">Keep exploring</span><h2>More <em>tourist visas</em></h2></div>
            <p>Planning a multi-stop trip? We handle visas for every destination below.</p>
          </header>
          <div className="lp-dgrid reveal-group">
            {others.map(v => (
              <Link key={v.slug} to={`/visa-services/${v.slug}`} className="lp-dcard">
                <div className="lp-dcard__arch">
                  <img src={small(v.image)} alt={v.name} loading="lazy" />
                  <span className="lp-dcard__flag"><i>{v.flag}</i>{v.shortName}</span>
                </div>
                <div className="lp-dcard__body">
                  <h3>{v.name}</h3>
                  <p>{v.tagline}</p>
                  <span className="lx-link">Discover <Icon name="arrow_right_alt" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={<>Ready to plan <em>your journey?</em></>} text="Get expert visa guidance tailored to your travel, study, work or business goals." />
    </div>
  );
}
