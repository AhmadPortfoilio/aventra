import { useState } from 'react';
import { Icon, useLpFx, PageHero } from '../components/lp';
import { SITE, img } from '../data/site';

const cards = [
  { icon: 'location_on', label: 'Visit us', value: SITE.address },
  { icon: 'call', label: 'Call or WhatsApp', value: SITE.phone, href: SITE.phoneHref },
  { icon: 'mail', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: 'schedule', label: 'Opening hours', value: SITE.hours },
];

export default function Contact() {
  const ref = useLpFx();
  const [done, setDone] = useState(false);
  const submit = (e) => { e.preventDefault(); setDone(true); e.target.reset(); };
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero compact eyebrow="Contact" crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title={<>Let’s start <em>the conversation.</em></>}
        lead="Book a free consultation or drop us a message. We reply within one working day."
        image={img('travelPrimary', 2000)} />
      <section className="lx-section">
        <div className="lx-container lp-contact">
          <div>
            <span className="lx-eyebrow reveal">Contact info</span>
            <h2 className="reveal" style={{ marginTop: 20 }}>We’d love to <em>hear from you</em></h2>
            <p className="reveal">Whether you have questions about a visa application or need personalised guidance, our team is here to help you move forward with confidence.</p>
            <div className="lp-contact__cards reveal-group">
              {cards.map(c => (
                <div key={c.label} className="lp-contact__card">
                  <Icon name={c.icon} />
                  <div><small>{c.label}</small>{c.href ? <a href={c.href}>{c.value}</a> : <strong>{c.value}</strong>}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lp-formcard lp-form reveal">
            {done ? (
              <div className="lp-form__done"><Icon name="check_circle" /><h2>Thank you</h2><p>A consultant will contact you within one working day.</p></div>
            ) : (
              <form onSubmit={submit}>
                <span className="lx-eyebrow">Free consultation</span>
                <h2>Send us a message</h2>
                <div className="form-group"><label>Name *</label><input type="text" required placeholder="Your full name" /></div>
                <div className="form-group"><label>Email *</label><input type="email" required placeholder="you@example.com" /></div>
                <div className="form-group"><label>Phone number *</label><input type="tel" required placeholder="+974 …" /></div>
                <div className="form-group"><label>I’m interested in</label>
                  <select defaultValue=""><option value="" disabled>Select a service</option><option>Tourist Visa</option><option>Work in Europe</option><option>Immigration</option><option>Something else</option></select>
                </div>
                <div className="form-group"><label>Message</label><textarea placeholder="Tell us about your plans…" /></div>
                <button type="submit" className="lx-btn lx-btn--gold lx-btn--block">Book free consultation <Icon name="arrow_forward" /></button>
              </form>
            )}
          </div>
        </div>
        <div className="lx-container">
          <div className="lp-map reveal">
            <iframe title="Aventra office location" loading="lazy" src="https://www.google.com/maps?q=Doha%2C%20Qatar&output=embed" />
          </div>
        </div>
      </section>
    </div>
  );
}
