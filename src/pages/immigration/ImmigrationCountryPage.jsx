import { Link, useParams } from 'react-router-dom';
import { immigration } from '../../data/destinations';
import { travelImages, img } from '../../data/site';
import { Icon, useLpFx, PageHero, LeadForm, PinnedCard, Faq, CtaBand, emphasizeTail } from '../../components/lp';

const big = (u) => u.replace(/w=\d+/, 'w=2000');
const small = (u) => u.replace(/w=\d+/, 'w=500');

export default function ImmigrationCountryPage() {
  const { slug } = useParams();
  const prog = immigration.find(p => p.slug === slug);
  const ref = useLpFx([slug]);

  if (!prog) {
    return (
      <div ref={ref} className="lx lp-page">
        <PageHero compact eyebrow="Immigration" title={<>Page <em>not found</em></>} lead="We could not find that program."
          actions={<Link to="/immigration" className="lx-btn lx-btn--gold">Back to immigration <Icon name="arrow_forward" /></Link>} />
      </div>
    );
  }

  const faq = [
    ...prog.faq,
    { q: 'Can Aventra guarantee approval?', a: 'No. The immigration authority makes the final decision. We prepare a complete, accurate file and guide you through every stage.' },
  ];
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero
        eyebrow="Immigration"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Immigration', to: '/immigration' }, { label: prog.name }]}
        title={emphasizeTail(prog.h1, 2)}
        lead={prog.intro}
        image={big(prog.image)}
        actions={<>
          <Link to="/contact-us" className="lx-btn lx-btn--gold">{prog.cta} <Icon name="arrow_forward" /></Link>
          <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> WhatsApp</a>
        </>}
        aside={<LeadForm context={`Immigration — ${prog.name}`} title="Book a consultation" sub="Tell us about your plans and a consultant will confirm which route fits." />}
      />

      <div className="lp-facts lx-container">
        <div className="lp-facts__grid reveal">
          {prog.keyFacts.slice(0, 4).map((f, i) => (
            <div key={i} className="lp-fact"><Icon name="check_circle" /><div><strong style={{ fontSize: '1.2rem' }}>{f}</strong></div></div>
          ))}
        </div>
      </div>

      <section className="lp-body">
        <div className="lx-container lp-split">
          <div className="lp-flow">
            {prog.keyFacts.length > 4 && (
              <section className="lp-block">
                <span className="lx-eyebrow">Key facts</span>
                <h2>The program <em>at a glance</em></h2>
                <ul className="lp-why reveal-group">{prog.keyFacts.map((f, i) => <li key={i}><Icon name="check" />{f}</li>)}</ul>
              </section>
            )}

            {prog.whoFor.length > 0 && (
              <section className="lp-block">
                <span className="lx-eyebrow">Who it is for</span>
                <h2>Is this <em>right for you?</em></h2>
                <ul className="lp-ilist lp-ilist--stack reveal-group">
                  {prog.whoFor.map((w, i) => <li key={i}><Icon name="person_check" />{w}</li>)}
                </ul>
              </section>
            )}

            <section className="lp-block">
              <span className="lx-eyebrow">Requirements</span>
              <h2>What you <em>need</em></h2>
              <div className="lp-docs reveal-group">
                {prog.requirements.map((r, i) => (
                  <div key={i} className="lp-doc"><span className="lp-doc__icon"><Icon name="task_alt" /></span><div><h4 style={{ fontSize: '1.3rem' }}>{r}</h4></div></div>
                ))}
              </div>
            </section>

            <section className="lp-block">
              <span className="lx-eyebrow">Your path</span>
              <h2>Steps to <em>residency</em></h2>
              <div className="lp-tl reveal-group">
                {prog.steps.map((s, i) => (
                  <div key={i} className="lp-tl__item">
                    <span className="lp-tl__num">0{i + 1}</span>
                    <div><h4>{s}</h4></div>
                  </div>
                ))}
              </div>
            </section>

            {prog.feeSchedule && (
              <section className="lp-block">
                <span className="lx-eyebrow">Process &amp; fee schedule</span>
                <h2>What it costs, <em>stage by stage</em></h2>
                <div className="lp-feelist reveal">
                  {prog.feeSchedule.map((r, i) => (
                    <div key={i} className="lp-fee"><span>{r.stage}</span><span>{r.timeline}</span><span>{r.fee}</span></div>
                  ))}
                </div>
                {prog.price && (
                  <div className="lp-price reveal">
                    <div><small>Total package price</small><strong>{prog.price}</strong></div>
                    {prog.priceNote && <p>{prog.priceNote}</p>}
                  </div>
                )}
                {prog.included && (
                  <div className="lp-incl reveal-group">
                    <div><h4>Included</h4><ul>{prog.included.map((x, i) => <li key={i}><Icon name="check_circle" />{x}</li>)}</ul></div>
                    <div className="lp-incl__no"><h4>Not included</h4><ul>{(prog.notIncluded || []).map((x, i) => <li key={i}><Icon name="cancel" />{x}</li>)}</ul></div>
                  </div>
                )}
              </section>
            )}

            <section className="lp-block">
              <span className="lx-eyebrow">FAQ</span>
              <h2>Questions &amp; <em>answers</em></h2>
              <Faq items={faq} />
            </section>
          </div>

          <PinnedCard
            images={[small(prog.image), img('europePrimary', 500), travelImages[2]]}
            heading={<>Ready to start your <em>new life?</em></>}
            note={prog.cta}
            ctaText="Book a free consultation"
          />
        </div>
      </section>

      <CtaBand title={<>Your family’s next address <em>in Europe.</em></>} text="Book a free call and get a clear plan, timeline and cost." />
    </div>
  );
}
