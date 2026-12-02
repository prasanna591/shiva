const SERVICES_LIST = [
  'Professional resort photos and videos',
  'Instagram Reels creation',
  'Room, pool, restaurant and amenities showcases',
  'Guest experience and lifestyle content',
  'Promotional and offer videos',
]

const GROWTH_POINTS = [
  'Increase Visibility: Make your resort reach more potential customers through engaging content.',
  'Showcase Experiences: Highlight rooms, swimming pools, food, ambience and unique facilities.',
  'Build Trust: Create authentic content that helps potential guests understand the experience.',
  'Generate Enquiries: Use consistent calls-to-action and WhatsApp integration to encourage booking enquiries.',
  'Improve Brand Identity: Maintain a consistent professional social media presence.',
]

const PLANS = [
  {
    name: 'Starter Plan',
    price: '₹12,000 / month',
    items: [
      '10 Instagram Reels',
      '1 on-site shoot session',
      'Professional video editing',
      'Content planning',
      'Captions and hashtags',
      'Instagram page management',
    ],
  },
  {
    name: 'Growth Plan',
    price: '₹20,000 / month',
    featured: true,
    items: [
      '18 Instagram Reels',
      '2 on-site shoot sessions',
      'Professional video editing',
      'Content strategy and calendar',
      'Instagram & Facebook management',
      'Captions, hashtags and posting',
      'Monthly performance report',
      'Promotional content',
    ],
  },
  {
    name: 'Premium Plan',
    price: '₹30,000 / month',
    items: [
      '25 Instagram Reels',
      '3–4 on-site shoot sessions',
      'Premium cinematic video editing',
      'Complete social media management',
      'Advanced content strategy',
      'Instagram & Facebook management',
      'Advanced content strategy',
      'Instagram & Facebook management',
      'Monthly performance analysis',
      'Brand awareness campaigns',
    ],
  },
]

const PROCESS_STEPS = [
  { step: 1, title: 'Understanding', text: 'We understand your resort, services, target audience and business goals.' },
  { step: 2, title: 'Planning', text: 'We develop a monthly content strategy and shooting plan.' },
  { step: 3, title: 'Production', text: 'Our team handles content shoots and creative production.' },
  { step: 4, title: 'Editing & Publishing', text: 'We edit, optimise and publish content across social media platforms.' },
  { step: 5, title: 'Performance Tracking', text: 'We analyse the results and improve the strategy.' },
]

const ADDITIONAL_SERVICES = [
  'Drone videography',
  'Professional photography',
  'Paid advertising campaigns',
  'Influencer collaborations',
  'Special promotional campaigns',
]

export default function Proposal() {
  return (
    <section id="proposal" className="section proposal-section" aria-labelledby="proposal-heading">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <h2 id="proposal-heading" data-wipe>Digital Marketing &amp; Social Media Proposal</h2>
            <p>Helping your resort grow online.</p>
          </div>
        </div>

        <div className="proposal-intro">
          <p>We help resorts build a strong digital presence, attract potential customers and grow booking enquiries through creative content and strategic social media marketing.</p>
          <p>Our objective is to turn social media attention into genuine guest enquiries and real bookings.</p>
        </div>

        <div className="proposal-block">
          <h3>1. Our services</h3>
          <ul className="proposal-list">
            {SERVICES_LIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="proposal-block">
          <h3>2. How we help grow your resort</h3>
          <ol className="proposal-list">
            {GROWTH_POINTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="proposal-block pricing">
          <h3>3. Monthly pricing plans</h3>
          <div className="plan-grid">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}
              >
                <div className="plan-head">
                  <span className="plan-name">{plan.name}</span>
                  {plan.featured && <span className="plan-badge">Recommended</span>}
                </div>
                <div className="plan-price">{plan.price}</div>
                <ul className="plan-list">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button className="btn btn-primary plan-cta" data-magnetic>Choose {plan.name}</button>
              </div>
            ))}
          </div>
          <p className="proposal-note">
            Advertising budget, influencer fees and additional production costs are charged separately. Shoot frequency and deliverables depend on the selected plan.
          </p>
        </div>

        <div className="proposal-block">
          <h3>4. Our work process</h3>
          <div className="process-grid">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="process-step">
                <span className="process-number">{s.step}</span>
                <div className="process-body">
                  <span className="process-title">{s.title}</span>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="proposal-block">
          <h3>5. Additional services</h3>
          <ul className="proposal-list">
            {ADDITIONAL_SERVICES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="proposal-cta-copy">Every resort has a unique experience. Let’s communicate it creatively, strengthen your online presence, and help your business grow.</p>
          <a href="#contact" className="btn btn-primary" data-magnetic>Let’s grow your resort together</a>
        </div>
      </div>
    </section>
  )
}
