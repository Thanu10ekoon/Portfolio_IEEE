import { useState } from 'react'
import viceChair1 from './assets/SB_ViceChairmen1.jpg'
import viceChair2 from './assets/SB_ViceChairmen2.jpg'
import viceChair3 from './assets/SB_ViceChairmen3.jpg'
import membershipLead1 from './assets/SB_MembershipLead1.jpg'
import membershipLead2 from './assets/SB_MembershipLead2.jpg'
import volunteerOfMonth from './assets/VolunteerofMonth.jpg'
import slsac1 from './assets/SLSAC1.jpg'
import xpo1 from './assets/Xpo1.jpg'
import xpo2 from './assets/Xpo2.jpg'
import xpo3 from './assets/Xpo3.jpg'
import xpo4 from './assets/Xpo4.jpg'
import xpo5 from './assets/Xpo5.jpg'
import xpo6 from './assets/Xpo6.jpg'
import emi1 from './assets/Emi1.jpg'
import emi2 from './assets/Emi2.jpg'
import emi3 from './assets/Emi3.jpg'
import volt1 from './assets/Volt1.jpg'
import volt2 from './assets/Volt2.jpg'
import volt3 from './assets/Volt3.jpg'
import e41 from './assets/E41.jpg'
import e42 from './assets/E42.jpg'
import e43 from './assets/E43.jpg'
import axiom from './assets/Axiom.jpg'
import esci from './assets/Esci.jpg'
import thanuProfile from './assets/Thanu21.jpg'

const stats = [
  { label: 'Years in IEEE', value: '3+' },
  { label: 'Leadership Roles', value: '4' },
  { label: 'Major Events', value: '6' },
  { label: 'Awards & Recognition', value: '1' },
]

const branchRoles = [
  {
    title: 'Vice Chairman',
    period: 'Feb 2026 - Present',
    organization: 'IEEE Student Branch, University of Ruhuna',
    badges: ['Leadership', 'Event Management'],
    summary:
      'Elected and serving as Vice Chairman of the 2025/2026 term, driving strategic and operational leadership.',
    bullets: [
      'Assists the Chairman with direction, planning, and execution across the student branch.',
      'Coordinates among PES, CS, ComSoc, IAS, RAS Student Chapters and WIE Affinity Group.',
      'Focuses on collaboration, member engagement, and sustainable growth with measurable impact.',
    ],
    gallery: [
      { src: viceChair1, label: 'Leadership Summit' },
      { src: viceChair2, label: 'Branch Strategy Meet' },
      { src: viceChair3, label: 'Community Outreach' },
    ],
  },
  {
    title: 'Membership and Recruitment Committee Lead',
    period: 'Mar 2025 - Feb 2026',
    organization: 'IEEE Student Branch, University of Ruhuna',
    badges: ['Leadership', 'Volunteerism'],
    summary:
      'Elected as the Membership and Recruitment Committee Lead of the Main Society.',
    bullets: [
      'Responsible for membership growth, engagement, and retention strategies.',
      'Promoted IEEE opportunities through student-focused campaigns and onboarding.',
      'Built a welcoming culture that strengthened active participation across chapters.',
    ],
    gallery: [
      { src: membershipLead1, label: 'Member Drive' },
      { src: membershipLead2, label: 'Onboarding Session' },
    ],
  },
  {
    title: 'Member',
    period: 'Jun 2023 - Feb 2025',
    organization: 'IEEE Student Branch, University of Ruhuna',
    badges: ['Volunteerism'],
    summary:
      'Foundational involvement supporting core initiatives and event delivery.',
    bullets: [
      'Contributed across committees, building leadership fundamentals and teamwork.',
    ],
  },
]

const events = [
  {
    title: 'CareerXpo 2.0',
    role: 'Chair',
    period: 'Official career fair of the Faculty of Engineering',
    badges: ['Leadership', 'Event Management'],
    description: [
      'Chaired the flagship career fair of the Faculty of Engineering, University of Ruhuna.',
      'Led planning, coordination, and execution with organizing committees and faculty leadership.',
      'Collaborated with industry representatives to connect leading Sri Lankan companies with students.',
      'Supported 300+ fresh graduates and internship pathways for third-year undergraduates.',
    ],
    gallery: [
      { src: xpo1, label: 'CareerXpo 2.0' },
      { src: xpo2, label: 'CareerXpo 2.0' },
      { src: xpo3, label: 'CareerXpo 2.0' },
      { src: xpo4, label: 'CareerXpo 2.0' },
      { src: xpo5, label: 'CareerXpo 2.0' },
      { src: xpo6, label: 'CareerXpo 2.0' },
    ],
  },
  {
    title: 'Eminence 5.0',
    role: 'Program Team Lead',
    period: 'Apr 2025 - Nov 2025',
    badges: ['Leadership', 'Event Management'],
    description: [
      'Led program planning under IEEE WIE Affinity Group, University of Ruhuna.',
      'Guided the most successful version to date with structured delivery and engagement.',
      'Strengthened teamwork and quality assurance throughout the event cycle.',
    ],
    gallery: [
      { src: emi1, label: 'Eminence 5.0' },
      { src: emi2, label: 'Eminence 5.0' },
      { src: emi3, label: 'Eminence 5.0' },
    ],
  },
  {
    title: 'VoltCast 1.0',
    role: 'Program Team Member',
    period: 'Jun 2024 - Oct 2024',
    badges: ['Event Management', 'Volunteerism'],
    description: [
      'Delivered responsibilities including Zoom Master, captions, flyer content, timelines, and delegate handling.',
      'Managed documentation, score management, responsibility division, and webinar coordination.',
      'Compered one webinar session for the series.',
    ],
    gallery: [
      { src: volt1, label: 'VoltCast 1.0' },
      { src: volt2, label: 'VoltCast 1.0' },
      { src: volt3, label: 'VoltCast 1.0' },
    ],
  },
  {
    title: 'Eminence 4.0',
    role: 'Program Team Member',
    period: 'Mar 2024 - Apr 2024',
    badges: ['Volunteerism', 'Recognition'],
    description: [
      'Contributed to empowering women in engineering through program delivery.',
      'Recognized with Best Affinity Group Project Award at IEEE Sri Lanka Section Awards 2024.',
    ],
    gallery: [
      { src: e41, label: 'Eminence 4.0' },
      { src: e42, label: 'Eminence 4.0' },
      { src: e43, label: 'Eminence 4.0' },
    ],
  },
  {
    title: 'Axiom 2.0',
    role: 'Program Team Member',
    period: 'May 2024 - Sep 2024',
    badges: ['Volunteerism', 'Event Management'],
    description: [
      'Supported foundational webinar series to prepare undergraduates for IEEEXtreme.',
      'Recognized as Volunteer of the Month for consistent delivery.',
    ],
    gallery: [{ src: axiom, label: 'Axiom 2.0' }],
  },
  {
    title: "eSCiRo 23' / IEEE JAMBORIEEE",
    role: 'Public Relations & Publicity Team Member',
    period: 'Nov 2023 - Mar 2024',
    badges: ['Volunteerism', 'Event Management'],
    description: [
      'Led fundraising and promotion efforts for a multi-university collaboration.',
      'Coordinated with engineering undergraduates from University of Ruhuna, South Eastern University of Sri Lanka, and Colombo International Nautical & Engineering College.',
    ],
    gallery: [{ src: esci, label: "eSCiRo 23'" }],
  },
]

const awards = [
  {
    title: 'Volunteer of the Month',
    period: 'July 2024',
    organization: 'IEEE Student Branch, University of Ruhuna',
    note: 'I have been recognised as one of the "Volunteers of the Month" by IEEE Student Branch, University of Ruhuna for my contribution to IEEE. I think this was awarded to me for working punctually for both VoltCast 1.0 and Axiom 2.0 organizing committees simultaneously without compromising my academic career',
  },
]

const sriLankaSection = {
  title: 'Webmaster, SLSAC',
  period: 'Jan 2026 - Present',
  organization: 'IEEE Sri Lanka Section - Public Visibility & Recognitions',
  badges: ['Web Development', 'Leadership'],
  summary:
    'Managing the IEEE.lk domain and developing the web system for the 2026 term.',
  bullets: [
    'Owns web infrastructure for public visibility and recognitions initiatives.',
    'Delivers a future-ready platform aligned with IEEE Sri Lanka Section goals.',
    'Builds scalable systems that spotlight achievements and community impact.',
  ],
  gallery: [{ src: slsac1, label: 'SLSAC' }],
}

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Student Branch' },
  { id: 'events', label: 'Events' },
  { id: 'awards', label: 'Awards' },
  { id: 'sri-lanka', label: 'IEEE SL' },
]

function App() {
  const [lightbox, setLightbox] = useState(null)

  const openLightbox = (item) => {
    setLightbox(item)
  }

  const closeLightbox = (event) => {
    if (event) {
      event.stopPropagation()
    }
    setLightbox(null)
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="nav-brand">
          <img className="brand-photo" src={thanuProfile} alt="Thanujaya Tennekoon" />
          <div>
            <p className="brand-title">Thanujaya Tennekoon</p>
            <p className="brand-subtitle">IEEE Leadership Portfolio</p>
          </div>
        </div>
        <nav className="nav-links">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#experience">
          View Experience
        </a>
      </header>

      <main>
        <section id="hero" className="section hero-section">
          <div className="hero-content">
            <div className="badge-row">
              <span className="badge">Leadership</span>
              <span className="badge">Event Management</span>
              <span className="badge">Volunteerism</span>
              <span className="badge">Web Development</span>
            </div>
            <h1>
              IEEE Leader, Organizer, and Volunteer
              <span className="accent"> with a focus on student impact.</span>
            </h1>
            <p className="hero-subtitle">
              IEEE Leadership, Event Excellence, and Student Impact
            </p>
            <p className="hero-summary">
              Driving collaboration across IEEE Student Branch University of Ruhuna and IEEE Sri Lanka Section, delivering
              measurable outcomes through strategic leadership, technical contribution, and community service.
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#experience">
                View Experience
              </a>
              <a className="ghost-btn" href="#events">
                Explore Events
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="hero-card-wrap">
              <div className="hero-profile-frame">
                <img src={thanuProfile} alt="Thanujaya Tennekoon" />
              </div>
              <div className="hero-card glass">
                <div className="hero-card-header">
                  <p className="eyebrow">IEEE Leadership Profile</p>
                  <span className="status">Active</span>
                </div>
                <h3>Building technical communities and leading with purpose.</h3>
                <div className="hero-metrics">
                  {stats.map((stat) => (
                    <div key={stat.label} className="metric">
                      <span className="metric-value">{stat.value}</span>
                      <span className="metric-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Leadership with an IEEE spirit</h2>
            <p className="section-subtitle">
              A professional journey grounded in leadership, teamwork, volunteerism, and high-impact event execution.
            </p>
          </div>
          <div className="glass info-grid">
            <p>
              My IEEE journey spans the IEEE Student Branch University of Ruhuna and the IEEE Sri Lanka Section. I lead
              teams that deliver measurable student outcomes while nurturing inclusive, collaborative communities.
            </p>
            <p>
              From strategic planning to hands-on delivery, I focus on operational excellence, member engagement, and
              sustainable growth. Every initiative is designed to amplify student impact and strengthen IEEE presence.
            </p>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <h2>IEEE Student Branch - University of Ruhuna</h2>
            <p className="section-subtitle">
              A progression of roles centered on collaboration, chapter coordination, and member engagement.
            </p>
          </div>
          <div className="timeline">
            {branchRoles.map((role) => (
              <article key={role.title} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="glass timeline-card">
                  <div className="card-header">
                    <div>
                      <h3>{role.title}</h3>
                      <p className="muted">{role.organization}</p>
                    </div>
                    <span className="pill">{role.period}</span>
                  </div>
                  <p>{role.summary}</p>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {role.gallery && (
                    <div className="gallery-grid">
                      {role.gallery.map((item) => (
                        <div key={item.label ?? item} className="gallery-item">
                          {typeof item === 'string' ? (
                            <span>{item}</span>
                          ) : (
                            <button
                              type="button"
                              className="gallery-photo"
                              onClick={() => openLightbox(item)}
                            >
                              <img src={item.src} alt={item.label} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="events" className="section">
          <div className="section-heading">
            <p className="eyebrow">Events & Contributions</p>
            <h2>Flagship events organized under IEEE Student Branch</h2>
            <p className="section-subtitle">
              High-impact events delivered through structured leadership, detailed coordination, and teamwork.
            </p>
          </div>
          <div className="events-grid">
            {events.map((event) => (
              <article key={event.title} className="glass event-card">
                <div className="event-header">
                  <div>
                    <h3>{event.title}</h3>
                    <p className="muted">{event.role}</p>
                  </div>
                  <span className="pill">{event.period}</span>
                </div>
                <ul>
                  {event.description.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="gallery-grid event-gallery">
                  {event.gallery.map((item) => (
                    <div key={item.label ?? item} className="gallery-item">
                      {typeof item === 'string' ? (
                        <span>{item}</span>
                      ) : (
                        <button
                          type="button"
                          className="gallery-photo"
                          onClick={() => openLightbox(item)}
                        >
                          <img src={item.src} alt={item.label} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="awards" className="section">
          <div className="section-heading">
            <p className="eyebrow">Awards & Recognition</p>
            <h2>Spotlight recognition</h2>
            <p className="section-subtitle">
              Celebrating consistent execution, reliability, and leadership under pressure.
            </p>
          </div>
          <div className="award-grid">
            {awards.map((award) => (
              <article key={award.title} className="glass award-card">
                <div className="award-badge">Recognition</div>
                <h3>{award.title}</h3>
                <p className="muted">{award.organization}</p>
                <p className="pill">{award.period}</p>
                <p>{award.note}</p>
                <div className="gallery-item single">
                  <button
                    type="button"
                    className="gallery-photo"
                    onClick={() => openLightbox({ src: volunteerOfMonth, label: award.title })}
                  >
                    <img src={volunteerOfMonth} alt={award.title} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="sri-lanka" className="section">
          <div className="section-heading">
            <p className="eyebrow">IEEE Sri Lanka Section</p>
            <h2>Technical leadership at the section level</h2>
            <p className="section-subtitle">
              A future-oriented role focused on web infrastructure and digital visibility.
            </p>
          </div>
          <div className="glass sri-card">
            <div className="card-header">
              <div>
                <h3>{sriLankaSection.title}</h3>
                <p className="muted">{sriLankaSection.organization}</p>
              </div>
              <span className="pill">{sriLankaSection.period}</span>
            </div>
            <p>{sriLankaSection.summary}</p>
            <ul>
              {sriLankaSection.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="gallery-grid">
              {sriLankaSection.gallery.map((item) => (
                <div key={item.label ?? item} className="gallery-item single">
                  {typeof item === 'string' ? (
                    <span>{item}</span>
                  ) : (
                    <button
                      type="button"
                      className="gallery-photo"
                      onClick={() => openLightbox(item)}
                    >
                      <img src={item.src} alt={item.label} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {lightbox && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true">
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close image"
            onClick={closeLightbox}
          >
            ×
          </button>
          <img
            className="lightbox-image"
            src={lightbox.src}
            alt={lightbox.label}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <footer className="footer">
        <p>Committed to empowering engineers, advancing IEEE values, and delivering lasting student impact.</p>
        <span className="footer-mark">IEEE Leadership Portfolio</span>
      </footer>
    </div>
  )
}

export default App
