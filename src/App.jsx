import React, { useEffect } from 'react';

const links = {
  github: 'https://github.com/taimoor1Abbasi',
  linkedin: 'https://www.linkedin.com/in/taimoor-abbasi-0b20b3242/',
  email: 'mailto:taimoorabbasia6@gmail.com',
};

const projects = [
  {
    number: '01',
    name: 'UberPrototype',
    type: 'Mobile experience',
    description:
      'A ride-booking prototype with interactive maps, live location, destination search, and ride selection.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Maps'],
    href: `${links.github}/UberPrototype`,
    tone: 'violet',
  },
  {
    number: '02',
    name: 'Shopcentral',
    type: 'Web application',
    description:
      'A customer interface with Supabase-backed records and an invitation flow.',
    stack: ['JavaScript', 'Supabase'],
    href: `${links.github}/Shopcentral`,
    tone: 'lime',
  },
  {
    number: '03',
    name: 'Chat app',
    type: 'Web application',
    description: 'A chat application published as a public GitHub project.',
    stack: ['JavaScript'],
    href: `${links.github}/test-app`,
    tone: 'orange',
  },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function ProjectCard({ project }) {
  return (
    <a
      className={`tb-project tb-project--${project.tone}`}
      href={project.href}
      target="_blank"
      rel="noreferrer"
    >
      <div className="tb-project__top">
        <span className="tb-project__number">{project.number}</span>
        <span className="tb-project__type">{project.type}</span>
        <span className="tb-project__arrow"><Arrow diagonal /></span>
      </div>
      <div className="tb-project__content">
        <p>{project.description}</p>
        <div className="tb-tags" aria-label="Technologies">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
      <h3>{project.name}</h3>
    </a>
  );
}

export default function App() {
  useEffect(() => {
    const sectionByPath = {
      '/work': 'work',
      '/work.html': 'work',
      '/about': 'about',
      '/about.html': 'about',
      '/contact': 'contact',
      '/contact.html': 'contact',
    };
    const sectionId = sectionByPath[window.location.pathname.toLowerCase()];
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView();
    }
  }, []);

  return (
    <div className="tb-site">
      <header className="tb-header">
        <a className="tb-wordmark" href="#home" aria-label="Taimoor Abbasi, home">
          <span className="tb-wordmark__mark">TA</span>
          <span>TAIMOOR ABBASI</span>
        </a>
        <nav className="tb-nav" aria-label="Main navigation">
          <a href="#work">Work <span>03</span></a>
          <a href="#about">About</a>
          <a className="tb-nav__contact" href="#contact">Let’s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="tb-hero" id="home">
          <div className="tb-hero__copy">
            <p className="tb-eyebrow"><span className="tb-status-dot" /> FULL-STACK DEVELOPER · SECURITY-FIRST</p>
            <h1>Engineering secure products for the <em>real world.</em></h1>
            <div className="tb-hero__bottom">
              <p>
                I’m Taimoor Abbasi, a full-stack developer with 4+ years of
                experience building fast, scalable, security-first web and mobile applications.
              </p>
              <a className="tb-button" href="#work">Explore selected work <Arrow /></a>
            </div>
          </div>
          <aside className="tb-profile-card" aria-label="Profile">
            <div className="tb-profile-card__top">
              <span>MILTON, ONTARIO · CANADA</span>
              <span>TA</span>
            </div>
            <div className="tb-profile-card__portrait">
              <img
                src="/assets/taimoor-profile.jpg"
                alt="Portrait"
              />
            </div>
            <div className="tb-profile-card__bottom">
              <span>4+ YEARS EXPERIENCE</span>
              <span>WEB · iOS · ANDROID</span>
            </div>
            <span className="tb-profile-card__scribble" aria-hidden="true">↗</span>
          </aside>
          <div className="tb-hero__index"><span>01</span> / 03</div>
        </section>

        <section className="tb-work" id="work">
          <div className="tb-section-heading">
            <p className="tb-eyebrow">A FEW THINGS I’VE BUILT</p>
            <h2>Selected work<span className="tb-accent-dot">.</span></h2>
            <p className="tb-section-heading__note">
              Experiments and applications from my public GitHub projects.
            </p>
          </div>
          <div className="tb-project-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <a className="tb-text-link" href={links.github} target="_blank" rel="noreferrer">
            Browse all public repositories <Arrow diagonal />
          </a>
        </section>

        <section className="tb-about" id="about">
          <div className="tb-about__label">
            <p className="tb-eyebrow">A LITTLE ABOUT ME</p>
            <span className="tb-about__asterisk" aria-hidden="true">✳</span>
          </div>
          <div className="tb-about__content">
            <h2>
              Full-stack craft.<br />Security-first <em>thinking.</em>
            </h2>
            <p className="tb-about__intro">
              I build fast, scalable web applications—from startup MVPs and SaaS
              platforms to e-commerce stores and real-time dashboards. My
              networking and security-operations background shapes how I protect
              user data and design reliable systems.
            </p>
            <div className="tb-resume-skills">
              <div className="tb-resume-skills__group">
                <h3>Development</h3>
                <div className="tb-tags">
                  {['Full-stack development', 'TypeScript', 'React', 'Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Material UI'].map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className="tb-resume-skills__group">
                <h3>APIs &amp; delivery</h3>
                <div className="tb-tags">
                  {['REST / GraphQL', 'Docker', 'AWS', 'Vercel', 'Payment gateways', 'Webhooks'].map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className="tb-resume-skills__group">
                <h3>Security</h3>
                <div className="tb-tags">
                  {['RBAC', 'OAuth 2.0', 'JWT', 'Session security', 'Auth hardening', 'Network monitoring'].map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="tb-resume-block">
              <h3 className="tb-resume-block__heading">Experience</h3>
              <article className="tb-resume-entry">
                <div className="tb-resume-entry__meta">
                  <span>APR 2021 — PRESENT</span>
                  <span>PAKISTAN · CANADA</span>
                </div>
                <h4>Full-Stack Web Developer</h4>
                <ul>
                  <li>Built web applications and MVPs end-to-end, from database schemas and REST/GraphQL APIs to responsive React and Next.js interfaces.</li>
                  <li>Delivered SaaS and real-time dashboards with RBAC, OAuth 2.0, JWT, session security, and multi-tenant workflows.</li>
                  <li>Integrated payment gateways, third-party APIs, and webhooks; improved performance, authentication hardening, and cloud deployment.</li>
                </ul>
              </article>
              <article className="tb-resume-entry">
                <div className="tb-resume-entry__meta">
                  <span>FEB 2020 — NOV 2020</span>
                  <span>PAKISTAN</span>
                </div>
                <h4>Intern</h4>
                <p className="tb-resume-entry__organization">O3 Interfaces</p>
                <ul>
                  <li>Maintained and enhanced an Android banking app for account management, fund transfers, and transaction history.</li>
                  <li>Integrated HTTPS and OAuth 2.0 APIs to protect user and financial data.</li>
                  <li>Ran unit tests and vulnerability scans during Agile sprints to support reliable releases.</li>
                </ul>
              </article>
            </div>
            <div className="tb-resume-block tb-education">
              <h3 className="tb-resume-block__heading">Education &amp; certifications</h3>
              <div className="tb-education__grid">
                <article>
                  <span>MAY 2022 — AUG 2023</span>
                  <h4>Diploma, Computer Programming (Specific Applications)</h4>
                  <p>Seneca College</p>
                </article>
                <article>
                  <span>SEP 2016 — JUL 2020</span>
                  <h4>Bachelor of Science, Computer Science</h4>
                  <p>Shaheed Zulfikar Ali Bhutto Institute of Science and Technology</p>
                </article>
              </div>
              <div className="tb-certifications">
                <span>PROFESSIONAL CERTIFICATIONS</span>
                <div className="tb-tags">
                  <span>CCNA</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="tb-contact" id="contact">
          <p className="tb-eyebrow">HAVE AN IDEA?</p>
          <h2>Let’s build<br /><em>something meaningful.</em></h2>
          <p className="tb-contact__note">
            Based in Milton, Ontario. Reach out by email or connect with me online.
          </p>
          <div className="tb-contact__links">
            <a href={links.email}>Email <Arrow diagonal /></a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow diagonal />
            </a>
            <a href={links.github} target="_blank" rel="noreferrer">
              GitHub <Arrow diagonal />
            </a>
          </div>
          <footer className="tb-footer">
            <a className="tb-wordmark tb-wordmark--footer" href="#home">
              <span className="tb-wordmark__mark">TA</span>
              <span>TAIMOOR ABBASI</span>
            </a>
            <span>Made with intention · 2026</span>
            <a href="#home">Back to top ↑</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
