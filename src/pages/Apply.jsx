import { useState } from 'react';
import { Icon, useLpFx, PageHero } from '../components/lp';
import { img } from '../data/site';


const trades = ['Welding / Fabrication', 'Electrical', 'Plumbing', 'Construction / Masonry', 'Painting / Finishing', 'HVAC / Refrigeration', 'Automotive Mechanic', 'Agriculture / Farming', 'Hospitality / Kitchen', 'Cleaning / Housekeeping', 'Warehouse / Logistics', 'Other'];

export default function Apply() {
  const ref = useLpFx();
  const [submitted, setSubmitted] = useState(false);


  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div ref={ref} className="lx lp-page">
      <PageHero compact eyebrow="Apply" crumbs={[{ label: 'Home', to: '/' }, { label: 'Apply' }]}
        title={<>Apply for a <em>European job</em></>}
        lead="Fill out the form below and we will match you with open positions in Europe."
        image={img('travelPrimary', 2000)} />

      <section className="lx-section lp-formsec">
        <div className="lx-container lp-formwrap">
          <div className="lp-formcard lp-form">
          {submitted ? (
            <div className="lp-form__done" style={{ textAlign: 'center', padding: '60px 0' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gold)', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
              </div>
              <h2>Application Received</h2>
              <p style={{ marginTop: '12px', fontWeight: 300, maxWidth: '500px', margin: '12px auto 0' }}>Thank you for applying. A recruitment consultant will review your details and contact you within 48 hours.</p>
            </div>
          ) : (
            <>
              <span className="lx-eyebrow reveal">Job Application</span>
              <h2>Your Details</h2>
              <form className="form reveal" onSubmit={handleSubmit} style={{ marginTop: '36px' }}>
                <div className="form__row">
                  <div className="form__group"><label>Full Name *</label><input type="text" required placeholder="Your full name" /></div>
                  <div className="form__group"><label>WhatsApp Number *</label><input type="tel" required placeholder="+974 ..." /></div>
                </div>
                <div className="form__row">
                  <div className="form__group"><label>Email</label><input type="email" placeholder="email@example.com" /></div>
                  <div className="form__group"><label>Nationality *</label><input type="text" required placeholder="e.g. Pakistani" /></div>
                </div>
                <div className="form__row">
                  <div className="form__group"><label>Current Country *</label><input type="text" required placeholder="e.g. Qatar" /></div>
                  <div className="form__group">
                    <label>Primary Trade / Skill *</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select your trade</option>
                      {trades.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form__group">
                  <label>Years of Experience *</label>
                  <select required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Less than 1 year</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                </div>
                <div className="form__group">
                  <label>Preferred Destination</label>
                  <select defaultValue="">
                    <option value="">No preference</option>
                    <option>Croatia</option>
                    <option>Bosnia & Herzegovina</option>
                    <option>Montenegro</option>
                    <option>Moldova</option>
                    <option>Portugal</option>
                    <option>Malta</option>
                  </select>
                </div>
                <div className="form__group">
                  <label>Tell Us About Yourself</label>
                  <textarea rows="4" placeholder="Briefly describe your work experience, certifications, and what kind of job you are looking for..." />
                </div>
                <button type="submit" className="lx-btn lx-btn--gold" style={{ marginTop: '8px' }}>Submit Application <Icon name="arrow_forward" /></button>
              </form>
            </>
          )}
          </div>
        </div>
      </section>
    </div>
  );
}
