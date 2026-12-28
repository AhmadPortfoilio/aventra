import { Icon, useLpFx, PageHero, CtaBand } from '../components/lp';
import { img } from '../data/site';

const posts = [
  { id: 1, title: 'Portugal D1 vs D2 vs D8: Which Visa Is Right for You?', excerpt: 'A side-by-side comparison of Portugal\'s three main residence visas — who qualifies, what it costs, and how long it takes.', image: img('europePrimary', 600), date: 'Dec 2024', category: 'Immigration' },
  { id: 2, title: 'How to Get a Schengen Visa from Qatar in 2025', excerpt: 'Step-by-step guide to applying for a Schengen tourist visa from Doha — documents, appointment tips, and common mistakes.', image: img('europePrimary', 600), date: 'Nov 2024', category: 'Tourist Visas' },
  { id: 3, title: 'Working in Croatia: What Pakistani Workers Need to Know', excerpt: 'Salaries, living costs, language, and what to expect when you arrive — an honest guide for first-time workers.', image: img('europeHistoric', 600), date: 'Oct 2024', category: 'Work in Europe' },
  { id: 4, title: 'UAE Visit Visa Changes 2025: What\'s New', excerpt: 'The UAE has updated its visa categories and fees. Here is what has changed and what it means for travellers from Qatar.', image: img('travelPrimary', 600), date: 'Sep 2024', category: 'Tourist Visas' },
  { id: 5, title: 'Montenegro Residency: A Hidden Gem in the Balkans', excerpt: 'Low cost of living, easy residency rules, and a path to EU membership — why Montenegro is gaining attention.', image: img('montenegroFeature', 600), date: 'Aug 2024', category: 'Immigration' },
  { id: 6, title: '5 Mistakes That Get Your Visa Rejected', excerpt: 'Common errors we see every week — and how to avoid them so your application goes through the first time.', image: img('travelSecondary', 600), date: 'Jul 2024', category: 'Tips' },
];

const Card = ({ post }) => (
  <article className="lp-post">
    <div className="lp-post__img"><img src={post.image.replace(/w=\d+/, 'w=800')} alt={post.title} loading="lazy" /></div>
    <div className="lp-post__body">
      <span className="lx-eyebrow">{post.category} · {post.date}</span>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="lx-link">Read article <Icon name="arrow_right_alt" /></span>
    </div>
  </article>
);

export default function Blog() {
  const ref = useLpFx();
  const [first, ...rest] = posts;
  return (
    <div ref={ref} className="lx lp-page">
      <PageHero compact eyebrow="Blog" crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        title={<>Visa &amp; immigration <em>insights.</em></>}
        lead="Practical advice on visas, work permits and immigration, written by our consultants."
        image={img('workplace', 2000)} />
      <section className="lx-section">
        <div className="lx-container">
          <article className="lp-feature reveal">
            <img src={first.image.replace(/w=\d+/, 'w=1200')} alt={first.title} />
            <div className="lp-feature__body">
              <span className="lx-eyebrow">Featured · {first.category}</span>
              <h3>{first.title}</h3>
              <p>{first.excerpt}</p>
              <span className="lx-link">Read article <Icon name="arrow_right_alt" /></span>
            </div>
          </article>
          <div className="lp-posts reveal-group">{rest.map(p => <Card key={p.id} post={p} />)}</div>
        </div>
      </section>
      <CtaBand title={<>Have a question? <em>Ask us.</em></>} text="Book a free consultation and get a personal answer." info={false} />
    </div>
  );
}
