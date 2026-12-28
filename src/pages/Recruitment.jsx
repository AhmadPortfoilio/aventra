import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, useLpFx, PageHero, CtaBand, Faq, SectionHead } from '../components/lp';
import { workInEurope } from '../data/destinations';
import { img } from '../data/site';

const afterSteps = [
  { num: '01', title: 'Screening call', desc: 'A recruitment consultant reviews your application and calls you within 2 working days.' },
  { num: '02', title: 'Skills proof', desc: 'Some roles ask for a short working video or a quick trade test — we tell you exactly what is needed.' },
  { num: '03', title: 'Employer selection', desc: 'Your profile goes to real employers. If one wants you, we arrange an interview or a direct offer.' },
  { num: '04', title: 'Contract & permit', desc: 'You sign the contract and the employer applies for your work permit, with us guiding every step.' },
];

const recruitFaq = [
  { q: 'Is there a fee to apply?', a: 'Applying and the screening call are free. Our service fee, if any, is only charged after you accept a confirmed offer, and we show it to you in writing beforehand.' },
  { q: 'How long does the whole process take?', a: 'Most placements take 3-6 months from application to travel, depending on the country and the employer\'s own hiring timeline.' },
  { q: 'What if no employer selects me?', a: 'We keep your profile active and resubmit it to new openings as they come in. There is no obligation and no cost for this.' },
  { q: 'Can I apply for more than one country?', a: 'Yes. Mention every country and trade you are open to in the message field, and we will match you against all of them.' },
];


const jobOptions = [
  'Drivers & transport', 'Construction (masons, carpenters, steel fixers)', 'Welding & metalwork',
  'Factory & production', 'Warehouse & forklift', 'Mechanics & electricians', 'Butchery, kitchen & bakery',
  'Hotel & hospitality', 'Chef', 'Care & wellness (nanny, caregiver)', 'Massage therapist', 'Marine (deckhand/technician)',
  'Office & administrative', 'General labour & farming', 'Other',
];

const countryOptions = workInEurope.map(j => j.name.replace('Jobs in ', '').replace(' Work Visa', '').replace(' Work Permit', ''));

const hearAboutOptions = ['Instagram', 'Facebook', 'TikTok', 'Website', 'Friend or family', 'Other'];

const DOCS_FORM_LINK = 'https://forms.gle/pMEBv4sdpVbWgkjo7';

const YesNo = ({ label, name }) => (
  <div className="form-group">
    <label>{label}</label>
    <select name={name} required defaultValue="">
      <option value="" disabled>Select</option>
      <option>Yes</option>
      <option>No</option>
    </select>
  </div>
);

export default function Recruitment() {
  const ref = useLpFx();
  const [submitted, setSubmitted] = useState(false);
  const [jobChoice, setJobChoice] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={ref} className="lx lp-page">
      <PageHero compact eyebrow="Recruitment" crumbs={[{ label: 'Home', to: '/' }, { label: 'Recruitment' }]}
        title={<>Ready to start <em>your journey?</em></>}
        lead="Tell us about yourself, your work experience and your documents. It takes about 5 minutes."
        image={img('europeCoast', 2000)}
        actions={<>
          <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> Chat on WhatsApp</a>
          <Link to="/contact-us" className="lx-btn lx-btn--gold">Book a free call <Icon name="arrow_forward" /></Link>
        </>} />

      <section className="lx-section lp-formsec">
        <div className="lx-container lp-formwrap">
          <div className="lp-formcard lp-form">
          {submitted ? (
            <div className="lp-form__done" style={{ textAlign: 'center', padding: '60px 0' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gold)', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
              </div>
              <h2>Thank You</h2>
              <p style={{ marginTop: '12px', fontWeight: 300, maxWidth: '520px', margin: '12px auto 0' }}>We've received your details. Before we can review your profile, please also upload your documents through the link below — a recruiter will then contact you on WhatsApp within 3 working days.</p>
              <a href={DOCS_FORM_LINK} target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--gold" style={{ marginTop: '28px' }}>Upload Documents <Icon name="arrow_forward" /></a>
            </div>
          ) : (
            <form className="reveal" onSubmit={handleSubmit}>

              {/* Tell us about yourself */}
              <span className="lx-eyebrow">Tell Us About Yourself</span>
              <h2 style={{ marginBottom: '28px' }}>Your Details</h2>

              <div className="form__row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                <div className="form-group"><label>Full Name *</label><input type="text" required placeholder="As in your passport" /></div>
                <div className="form-group"><label>Email</label><input type="email" placeholder="email@example.com" /></div>
                <div className="form-group"><label>Mother's Full Name *</label><input type="text" required /></div>
                <div className="form-group"><label>Father's Full Name *</label><input type="text" required /></div>
                <div className="form-group"><label>WhatsApp Number *</label><input type="tel" required placeholder="+974..." /></div>
                <div className="form-group">
                  <label>Gender / Sex *</label>
                  <select required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div className="form-group"><label>Your Current Location *</label><input type="text" required placeholder="City, country" /></div>
                <div className="form-group"><label>Nationality *</label><input type="text" required /></div>
                <div className="form-group"><label>Your Telegram Number</label><input type="tel" placeholder="Optional" /></div>
                <div className="form-group"><label>Your Date of Birth *</label><input type="date" required /></div>
              </div>

              {/* Work experience */}
              <span className="lx-eyebrow" style={{ display: 'block', marginTop: '32px' }}>Work Experience &amp; Interest</span>
              <h2 style={{ marginBottom: '28px' }}>Your Work Background</h2>

              <div className="form-group"><label>Where do you work right now? *</label><input type="text" required placeholder="Current employer / trade" /></div>
              <div className="form-group"><label>How many years have you been working in your current country of residence? *</label><input type="text" required placeholder="e.g. 3 years" /></div>

              <div className="form-group">
                <label>What job are you applying for? *</label>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-light)', marginBottom: '8px' }}>Please select only a job you have past experience and supporting documents for. If you don't see your job below, select "Other" and tell us below.</p>
                <select required value={jobChoice} onChange={e => setJobChoice(e.target.value)}>
                  <option value="" disabled>Select a job</option>
                  {jobOptions.map(j => <option key={j} value={j}>{j}</option>)}
                </select>
              </div>

              {jobChoice === 'Other' && (
                <div className="form-group"><label>If "Other", please enter the job you are applying for *</label><input type="text" required placeholder="Your trade / role" /></div>
              )}

              <div className="form-group">
                <label>In what country would you like to apply? *</label>
                <select required defaultValue="">
                  <option value="" disabled>Select a country</option>
                  {countryOptions.map(c => <option key={c} value={c}>{c}</option>)}
                  <option>No preference</option>
                </select>
              </div>

              <YesNo label="Can you provide Proof of Residency? *" name="proofResidency" />
              <YesNo label="Can you provide your High School Diploma or School Certificate (Grade 12)? *" name="diploma" />
              <YesNo label="Can you provide your Certificate of Employment? *" name="employmentCert" />
              <YesNo label="For Filipinos: can you provide your NC2 or TESDA Certificate?" name="tesda" />
              <YesNo label="Can you provide your Massage Therapist Certificate from your current AND home country?" name="massageCert" />

              {/* Important notice */}
              <span className="lx-eyebrow" style={{ display: 'block', marginTop: '32px' }}>Important Notice</span>
              <div className="reveal" style={{ marginTop: '12px', padding: '20px 24px', background: 'var(--off-white)', borderRadius: 'var(--border-radius-sm)', borderLeft: '3px solid var(--gold)', marginBottom: '20px' }}>
                <p style={{ fontSize: '0.9rem' }}>Please ensure that you are qualified or have relevant experience for the position you are applying for. Make sure you can provide additional supporting documents (certificates, employment records, photos or videos) if requested.</p>
              </div>

              <YesNo label="Are you able to provide additional supporting documents if requested? *" name="additionalDocs" />
              <YesNo label="We require all candidates to show basic proficiency in English. Are you able to speak, read and write English at a basic level? *" name="englishLevel" />
              <YesNo label="Applying through Aventra involves a service fee, payable within 6 months. Are you able to commit to this financial requirement? *" name="feeCommit" />

              <div className="form-group">
                <label>How did you hear about us? *</label>
                <select required defaultValue="">
                  <option value="" disabled>Select</option>
                  {hearAboutOptions.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>

              {/* Document uploads */}
              <span className="lx-eyebrow" style={{ display: 'block', marginTop: '32px' }}>Document Uploads</span>
              <h2 style={{ marginBottom: '16px' }}>Have These Ready</h2>
              <p style={{ marginBottom: '16px' }}>Kindly make sure the following documents are clearly scanned or photographed and ready on your device before you upload:</p>
              <ul style={{ paddingLeft: '20px', marginBottom: '24px' }}>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>CV / Resume</li>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>Valid Passport Copy (valid for at least 2 years)</li>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>Proof of Residency (old ID or residence certificate)</li>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>Valid Residence IDs (both sides)</li>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>Grade 12 School Certificate / High School or College Diploma</li>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>Certificate of Employment or Employment Contract</li>
                <li style={{ fontSize: '0.95rem', padding: '4px 0', color: 'var(--text-secondary)' }}>For massage therapist applicants: valid Massage Therapist Certificate(s), both sides</li>
              </ul>

              <div className="form-group" style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <input type="checkbox" required id="declare" style={{ width: 'auto', marginTop: '4px' }} />
                <label htmlFor="declare" style={{ fontWeight: 300, fontSize: '0.9rem' }}>I confirm my passport is valid for at least 2 years, the information I've given is true, and I agree to the Privacy Policy.</label>
              </div>

              <button type="submit" className="lx-btn lx-btn--gold" style={{ marginTop: '16px', width: '100%', justifyContent: 'center' }}>
                Submit My Application <Icon name="arrow_forward" />
              </button>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-light)', marginTop: '16px', textAlign: 'center' }}>
                After submitting, you'll be asked to upload your documents via our secure upload form.
              </p>
            </form>
          )}
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--ivory">
        <div className="lx-container">
          <SectionHead eyebrow="After you apply" text="From your screening call to the day you travel, a named consultant stays on your file.">
            What happens <em>next</em>
          </SectionHead>
          <div className="lp-tl reveal-group" style={{ marginTop: 46 }}>
            {afterSteps.map(s => (
              <div key={s.num} className="lp-tl__item">
                <span className="lp-tl__num">{s.num}</span>
                <div><h4>{s.title}</h4><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section">
        <div className="lx-container">
          <SectionHead eyebrow="Open countries" split text="Open the page for your trade and country to see salary, requirements and openings.">
            Where you could be <em>working</em>
          </SectionHead>
          <div className="lp-dgrid reveal-group">
            {workInEurope.slice(0, 4).map(job => (
              <Link key={job.slug} to={`/work-in-europe/${job.slug}`} className="lp-dcard">
                <div className="lp-dcard__arch">
                  <img src={job.image.replace(/w=\d+/, 'w=600')} alt={job.name} loading="lazy" />
                  <span className="lp-dcard__flag"><i>{job.flag}</i>{job.openings === 'Various' ? 'Open roles' : `${job.openings} openings`}</span>
                </div>
                <div className="lp-dcard__body">
                  <h3>{job.name}</h3>
                  <p>{job.salary}</p>
                  <span className="lx-link">View jobs <Icon name="arrow_right_alt" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--ivory lx-faq">
        <div className="lx-container lx-faq__grid">
          <div className="lx-faq__side reveal">
            <span className="lx-eyebrow">FAQ</span>
            <h2>Before you <em>apply</em></h2>
            <p>What candidates ask us most.</p>
          </div>
          <Faq items={recruitFaq} />
        </div>
      </section>

      <CtaBand title={<>Ready to start <em>your journey?</em></>} text="Have questions before you apply? Book a free call with a consultant." primary={{ label: 'Book a free call', to: '/contact-us' }} info={false} />
    </div>
  );
}
