import { useEffect, useState } from 'react';
import { useLpFx, PageHero, CtaBand } from '../components/lp';
import { SITE, img } from '../data/site';

const sections = [
  { h: 'About Aventra', p: 'Aventra Consultancy & Services ("Aventra", "we", "us") is a consultancy registered in Doha, Qatar. We provide visa application assistance, recruitment services and immigration advisory. We are not a law firm and do not provide legal advice.' },
  { h: 'Services', p: 'Our services include document preparation, application review, employer matching and general guidance on visa and immigration processes. Final decisions on visa and permit applications rest with the relevant government authority; we do not guarantee approval.' },
  { h: 'Fees and Payment', p: 'All fees are quoted in the currency stated on the relevant service page or in your engagement letter. A non-refundable deposit is required to begin work on most services. The balance is due as stated in your engagement letter. Government fees, translation costs and courier charges are separate unless explicitly included.' },
  { h: 'Refund Policy', p: 'Deposits are non-refundable once work has begun. If Aventra is unable to proceed with your application for reasons within our control, we will refund any fees paid beyond the deposit. Government fees paid on your behalf are non-refundable.' },
  { h: 'Client Responsibilities', p: 'You agree to provide accurate, complete and truthful information. You are responsible for obtaining and providing all required documents in a timely manner. Delays caused by incomplete or inaccurate information are not the responsibility of Aventra.' },
  { h: 'Disclaimer', p: 'Aventra does not guarantee the outcome of any visa, work permit or residency application. Processing times quoted are estimates based on current government timelines and may change without notice. Information on this website is for general guidance only and does not constitute legal advice.' },
  { h: 'Limitation of Liability', p: "To the fullest extent permitted by law, Aventra's total liability for any claim arising from our services is limited to the fees you have paid to us for the specific service in question." },
  { h: 'Changes to These Terms', p: 'We may update these terms from time to time. The updated version will be posted on this page with the revised date. Continued use of our services after a change constitutes acceptance of the new terms.' },
  { h: 'Contact', p: 'For questions about these terms, contact us at:' },
];

export default function Terms() {
  const ref = useLpFx();
  const [active, setActive] = useState('s1');
  useEffect(() => {
    const els = sections.map((_, i) => document.getElementById('s' + (i + 1)));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-20% 0px -65% 0px' });
    els.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero compact eyebrow="Legal" crumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
        title={<>Terms <em>& Conditions</em></>}
        lead='Last updated: January 2025'
        image={img('workplace', 2000)} />
      <section className="lx-section">
        <div className="lx-container lp-legal">
          <div>
            {sections.map((s, i) => (
              <section key={i} id={'s' + (i + 1)} className="lp-legal__sec reveal">
                <h3><b>{String(i + 1).padStart(2, '0')}</b>{s.h}</h3>
                <p>{s.p}</p>
                {s.h === 'Contact' && <p style={{ marginTop: 12 }}><a href={`mailto:${SITE.email}`}>{SITE.email}</a> · <a href={SITE.phoneHref}>{SITE.phone}</a></p>}
              </section>
            ))}
          </div>
          <aside className="lp-toc">
            <span className="lx-eyebrow">On this page</span>
            <h4>Terms & Conditions</h4>
            {sections.map((s, i) => (
              <a key={i} href={'#s' + (i + 1)} className={active === 's' + (i + 1) ? 'active' : ''}>{i + 1}. {s.h}</a>
            ))}
          </aside>
        </div>
      </section>
      <CtaBand title={<>Questions? Talk <em>to us.</em></>} text="Our team is happy to explain anything on this page." info={false} />
    </div>
  );
}
