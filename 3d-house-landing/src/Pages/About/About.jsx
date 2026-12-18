import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import './About.css'

const clubs = ['Sydenham Park', 'Westgate', 'Preston Lions', 'Lalor Sloga']

// Replace draft content with client-approved names, roles, biographies and images.
// Image example: '/images/about/team/approved-filename.webp'
const teamMembers = [
  { id: 'daniel-markovski', name: 'Daniel Markovski', role: 'Director', bio: '[Add an approved short biography describing this person’s role and responsibilities.]', image: 'public\\images\\about\\Daniel-Markovski.webp' },
  {
    id: 'talha-ahmed',
    name: 'Talha Ahmed',
    role: 'Estimating and Operations Manager',
    bio: 'Talha holds a Master of Construction Management from Deakin University and leads estimating and operations at Premium Lining Solutions (PLS). He brings a practical understanding of how decisions made at tender affect costs, scheduling and installation on site. Working closely with builders, suppliers and installation teams, Talha oversees project delivery across plastering, AAC panels, insulation, cladding and wall wrap.',
    image: 'public\\images\\about\\Talha-Aejaz.webp',
  },
  {
    id: 'mohammed-mudasir',
    name: 'Mohammed Mudasir',
    role: 'Junior Estimator',
    bio: 'Mohammed holds a Bachelor of Architecture and specialises in plastering and insulation estimating at Premium Lining Solutions (PLS). He draws on his architectural training to read drawings, check specifications and prepare quantity takeoffs that help the team build accurate quotes with a clear scope of work.',
    image: 'public\\images\\about\\Mohammed-Mudassir.webp',
  },
]
const faqs = [
  { question: 'What types of projects does PLS work on?', answer: 'We support residential construction projects across Melbourne and Victoria. Send through your project details and we can discuss the scope and availability.' },
  { question: 'Can PLS provide an individual service?', answer: 'Yes. You can enquire about a single lining service or multiple systems for the same project.' },
  { question: 'What services does PLS offer?', answer: 'Our services include AAC / Hebel systems, external cladding, wall wrap, insulation, Rondo stud and track, and plaster systems. The scope depends on your project requirements.' },
  { question: 'Where does PLS operate?', answer: 'Premium Lining Solutions is based in Melbourne and works on projects across Victoria.' },
  { question: 'How do I request a quote?', answer: 'Send your project location, drawings if available, and required services through our contact page. Our team will review your enquiry.' },
]

export default function About() {
  const [openFaq, setOpenFaq] = useState(null)
  const reduceMotion = useReducedMotion()
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduceMotion ? 0 : 0.55 },
  }

  return (
    <div className="about-page">
      <section className="about-company" aria-labelledby="about-company-title">
        <div className="about-container about-company__grid">
          <motion.div {...reveal}>
            <span className="about-eyebrow">01 / ABOUT THE COMPANY</span>
            <h1 id="about-company-title">From frame<br /><em>to finish.</em></h1>
            <span className="about-company__est">ESTABLISHED 2022 · MELBOURNE, VICTORIA</span>
          </motion.div>
          <motion.div className="about-company__text" {...reveal}>
            <p>Established in 2022, Premium Lining Solutions is a Melbourne-based construction services business focused on residential lining and exterior wall systems.</p>
            <p>We bring complementary services together through a practical, coordinated approach — with attention to workmanship, communication and the details that help projects progress smoothly.</p>
            <p>Our work includes AAC / Hebel systems, cladding, wall wrap, insulation, stud and track, and plaster systems.</p>
          </motion.div>
        </div>
      </section>

      <section className="about-team" aria-labelledby="about-team-title">
        <div className="about-container">
          <motion.div className="about-team__heading" {...reveal}>
            <span className="about-eyebrow">02 / OUR PEOPLE</span>
            <h2 id="about-team-title">The people<br /><em>behind PLS.</em></h2>
          </motion.div>
          <div className="about-team__grid">
            {teamMembers.map((member) => (
              <motion.article key={member.id} className="about-team__member" aria-labelledby={`${member.id}-name`} {...reveal}>
                <div className="about-team__portrait">
                  {member.image ? (
                    <img src={member.image} alt={`Portrait of ${member.name}`} loading="lazy" decoding="async" width="600" height="750" />
                  ) : (
                    <div className="about-team__placeholder">Portrait to be supplied</div>
                  )}
                </div>
                <div className="about-team__details">
                  <p className="about-team__role">{member.role}</p>
                  <h3 id={`${member.id}-name`}>{member.name}</h3>
                  <p className="about-team__bio">{member.bio}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-faq" aria-labelledby="about-faq-title">
        <div className="about-container about-faq__grid">
          <motion.div {...reveal}>
            <span className="about-eyebrow">03 / FREQUENTLY ASKED QUESTIONS</span>
            <h2 id="about-faq-title">Good to know<br /><em>before we begin.</em></h2>
            <p className="about-faq__intro">A few helpful answers about our services and project enquiries.</p>
          </motion.div>
          <motion.div className="about-faq__list" {...reveal}>
            {faqs.map((faq, index) => {
              const expanded = openFaq === index
              return (
                <div className="about-faq__item" key={faq.question}>
                  <h3 className="about-faq__heading">
                    <button className="about-faq__question" type="button" aria-expanded={expanded} aria-controls={expanded ? `about-answer-${index}` : undefined} onClick={() => setOpenFaq(expanded ? null : index)}>
                      <span className="about-faq__number">{String(index + 1).padStart(2, '0')}</span>
                      <span>{faq.question}</span>
                      <span className="about-faq__toggle" aria-hidden="true">{expanded ? '−' : '+'}</span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div id={`about-answer-${index}`} className="about-faq__answer" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}>
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="about-feature" aria-labelledby="about-feature-title">
        <div className="about-feature__photo">
          <img src="/images/about/sydenham-park.webp" alt="Sydenham Park Soccer Club's 2026 club partner announcement featuring Premium Lining Solutions" loading="lazy" decoding="async" />
        </div>
        <div className="about-feature__content">
          <motion.div {...reveal}>
            <span className="about-eyebrow">PLS / COMMUNITY PARTNERSHIPS</span>
            <h2 id="about-feature-title">Backing the<br /><em>local game.</em></h2>
            <p>Premium Lining Solutions proudly supports local football and the communities that bring people together.</p>
            <span className="about-feature__subheading">CLUBS WE SUPPORT</span>
            <div className="about-feature__clubs">
              {clubs.map((club, index) => (
                <div className="about-feature__club" key={club}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{club}</strong>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      {/* The shared layout renders the existing footer after this page. */}
    </div>
  )
}
