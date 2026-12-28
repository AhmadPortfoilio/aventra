import { useEffect, useState } from 'react';
import { useLpFx, PageHero, CtaBand } from '../components/lp';
import { SITE, img } from '../data/site';

const sections = [
  { h: 'What We Collect', p: 'When you use our website or services, we may collect: your name, phone number, email address, nationality, passport details (when required for an application), and any other information you provide through our forms or in conversation with our consultants.' },
  { h: 'How We Use Your Information', p: 'We use your information to: process your visa, work permit or residency application; communicate with you about your case; match you with employers (recruitment services); send you updates about your application status; and improve our services.' },
  { h: 'Who We Share It With', p: 'We may share your information with: government authorities (as required for your application); prospective employers (recruitment services, with your consent); and trusted service providers who help us deliver our services (e.g. translation services, courier services). We do not sell your personal information to third parties.' },
  { h: 'Data Security', p: 'We take reasonable steps to protect your personal information from unauthorized access, loss or misuse. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.' },
  { h: 'Data Retention', p: 'We retain your personal information for as long as necessary to provide our services and comply with our legal obligations. After your case is closed, we may retain records for up to 7 years for legal and regulatory purposes.' },
  { h: 'Your Rights', p: 'You have the right to: request access to the personal information we hold about you; request correction of inaccurate information; request deletion of your information (subject to legal obligations); and withdraw consent for marketing communications at any time.' },
  { h: 'Cookies', p: 'Our website uses cookies to improve your browsing experience and analyze site traffic. You can control cookie settings through your browser. Essential cookies are required for the site to function properly.' },
  { h: 'Changes to This Policy', p: 'We may update this policy from time to time. The updated version will be posted on this page with the revised date.' },
  { h: 'Contact', p: 'For privacy-related questions, contact us at:' },
];

export default function Privacy() {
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
      <PageHero compact eyebrow="Legal" crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        title={<>Privacy <em>Policy</em></>}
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
            <h4>Privacy Policy</h4>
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
