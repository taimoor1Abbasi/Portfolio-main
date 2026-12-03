import React, { useEffect, useState } from 'react';

const links = {
  github: 'https://github.com/taimoor1Abbasi',
  linkedin: 'https://www.linkedin.com/in/taimoor-abbasi-0b20b3242/',
  email: 'mailto:taimoorabbasia6@gmail.com',
};

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

const projects = [
  {
    id: 'enso-impact',
    name: 'ENSO Impact',
    category: 'WEB PLATFORM · SUSTAINABILITY',
    summary: 'Sustainability platform helping SMEs organise actions, track progress and report clearly.',
    headline: 'Sustainability, made practical.',
    description:
      'ENSO gives busy teams a structured place to build a sustainability roadmap, manage initiatives and communicate progress to customers and suppliers.',
    website: 'https://www.ensoimpact.com/',
    slides: [
      {
        label: '01 / ROADMAP',
        title: 'Build a clear sustainability roadmap.',
        description:
          'A structured framework helps businesses understand what is already in place, spot gaps and prioritise practical next steps.',
        image: '/assets/projects/enso-roadmap.png',
        alt: 'ENSO sustainability roadmap interface',
      },
      {
        label: '02 / ACTIONS & PROGRESS',
        title: 'Keep initiatives moving.',
        description:
          'Organise sustainability actions in one place so teams can collaborate, track progress and stay focused on what comes next.',
        image: '/assets/projects/enso-actions.png',
        alt: 'ENSO platform action and progress tracking interface',
      },
      {
        label: '03 / REPORTING',
        title: 'Communicate progress with confidence.',
        description:
          'Use sustainability data to respond to customer and supplier requests and create credible reports for tenders and commercial needs.',
        image: '/assets/projects/enso-reporting.png',
        alt: 'ENSO sustainability reporting interface',
      },
    ],
  },
  {
    id: 'defonic',
    name: 'Defonic',
    category: 'DESKTOP SOFTWARE · AMBIENT AUDIO',
    summary: 'An ambient sound generator for building personalised soundscapes for focus and relaxation.',
    headline: 'Make room for focus.',
    description:
      'Defonic is a Windows sound mixer for creating immersive ambient soundscapes from layered environmental audio.',
    website: 'https://defonic.com/',
    slides: [
      {
        label: '01 / SOUND MIXER',
        title: 'Create a soundscape that feels yours.',
        description:
          'Mix ambient sounds into a personal backdrop for working, studying or taking time to relax.',
        image: '/assets/projects/defonic-start.png',
        alt: 'Defonic soundscape software interface',
      },
      {
        label: '02 / SOUND LIBRARY',
        title: 'Layer sounds into new combinations.',
        description:
          'Choose from more than 30 sounds and use presets as a starting point for your own atmosphere.',
        image: '/assets/projects/defonic-mixer.png',
        alt: 'Defonic ambient sound mixer interface',
      },
      {
        label: '03 / DESKTOP EXPERIENCE',
        title: 'A focused, standalone Windows app.',
        description:
          'The software works offline and includes a sleep timer, making it easy to keep a custom soundscape close at hand.',
        image: '/assets/projects/defonic-library.png',
        alt: 'Defonic desktop sound collection interface',
      },
    ],
  },
  {
    id: 'mint-invest',
    name: 'Mint Invest',
    category: 'PROPERTY INVESTMENT ADVISORY · AUSTRALIA',
    summary: 'Property strategy, research and buying support for Australian investors.',
    headline: 'Strategy before property.',
    description:
      'Mint helps people plan their next property move by comparing their goals, budget and current evidence before they commit.',
    website: 'https://mintinvest.com.au/',
    slides: [
      {
        label: '01 / SET THE BRIEF',
        title: 'Start with your goals.',
        description:
          'Build a clear brief around your position, timing and plans before looking at properties.',
        image: '/assets/projects/mintinvest-logo.png',
        imageTone: 'dark',
        alt: 'Mint Invest logo',
      },
      {
        label: '02 / TEST THE OPTIONS',
        title: 'Compare the evidence.',
        description:
          'Review location, demand, supply, comparable sales and rental assumptions against the brief.',
        visual: {
          eyebrow: 'RESEARCH CHECKS',
          items: ['Location & demand', 'Supply & competition', 'Rental assumptions', 'Comparable sales'],
        },
      },
      {
        label: '03 / MAKE A DECISION',
        title: 'Choose with context.',
        description:
          'Understand the trade-offs and decide whether to proceed, revise the brief or pause.',
        visual: {
          eyebrow: 'A CLEAR NEXT STEP',
          items: ['Proceed', 'Revise the brief', 'Pause'],
        },
      },
    ],
  },
  {
    id: 'ditchcarbon',
    name: 'DitchCarbon',
    category: 'SCOPE 3 · ENTERPRISE EMISSIONS',
    summary: 'An enterprise platform to measure supply-chain emissions and help drive reductions.',
    headline: 'From emissions data to action.',
    description:
      'DitchCarbon helps procurement, sustainability and finance teams calculate Scope 3 emissions, find hotspots and work with suppliers on reductions.',
    website: 'https://ditchcarbon.com/',
    slides: [
      {
        label: '01 / IDENTIFY',
        title: 'Build a clearer emissions baseline.',
        description:
          'Match suppliers against emissions profiles and combine available primary data with traceable sources.',
        image: '/assets/projects/ditchcarbon-calculation-methods.webp',
        alt: 'DitchCarbon calculation methods chart',
      },
      {
        label: '02 / ANALYSE',
        title: 'Find the biggest areas of impact.',
        description:
          'Explore emissions by supplier, category and region to focus attention where reductions matter most.',
        image: '/assets/projects/ditchcarbon-forecast.webp',
        alt: 'DitchCarbon emissions forecast chart',
      },
      {
        label: '03 / ACT',
        title: 'Track progress with suppliers.',
        description:
          'Share practical reduction opportunities, set targets and follow progress across the supply chain.',
        image: '/assets/projects/ditchcarbon-reduction-actions.webp',
        alt: 'DitchCarbon supplier reduction actions table',
      },
    ],
  },
  {
    id: 'culturecite',
    name: 'CultureCite',
    category: 'WORKPLACE EXPERIENCE PLATFORM',
    summary: 'A platform for documenting workplace experiences and finding support for next steps.',
    headline: 'Make workplace experiences easier to document.',
    description:
      'CultureCite helps employees track workplace experiences, organise supporting evidence and create visual reports to identify patterns.',
    website: 'https://culturecite.com/',
    slides: [
      {
        label: '01 / GUIDED PROMPTS',
        title: 'Keep a structured record.',
        description:
          'Step-by-step prompts help employees document the details of workplace experiences as they happen.',
        image: '/assets/projects/culturecite-guided-experience.png',
        alt: 'CultureCite workplace experience entry form',
      },
      {
        label: '02 / EVIDENCE & REPORTS',
        title: 'Bring details together.',
        description:
          'Store supporting documents and generate visual reports that help reveal patterns over time.',
        image: '/assets/projects/culturecite-dashboard.png',
        alt: 'CultureCite dashboard of documented workplace experiences',
      },
      {
        label: '03 / FIND SUPPORT',
        title: 'Explore informed next steps.',
        description:
          'CultureCite provides a CiteScore indicator and connects employees with local employment attorney resources.',
        image: '/assets/projects/culturecite-attorneys.png',
        alt: 'CultureCite employment attorney directory',
      },
    ],
  },
];

function ProjectShowcase({ project, index }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = project.slides[activeSlide];
  const slideId = `${project.id}-project-slide`;

  useEffect(() => {
    project.slides.forEach(({ image }) => {
      if (image) {
        const preloadedImage = new Image();
        preloadedImage.src = image;
      }
    });
  }, [project]);

  const changeSlide = (direction) => {
    setActiveSlide((current) => (
      (current + direction + project.slides.length) % project.slides.length
    ));
  };

  return (
    <div className="tb-project-showcase" id={project.id}>
      <div className="tb-section-heading">
        <p className="tb-eyebrow">{String(index + 1).padStart(2, '0')} / SELECTED PROJECT</p>
        <h2 id={`project-heading-${project.id}`}>{project.name}<span className="tb-accent-dot">.</span></h2>
        <p className="tb-section-heading__note">{project.summary}</p>
      </div>
      <div className="tb-project-feature">
        <div className="tb-project-feature__header">
          <div>
            <p className="tb-project-feature__eyebrow">{project.category}</p>
            <h3>{project.headline}</h3>
            <p className="tb-project-feature__description">{project.description}</p>
          </div>
          <a
            className="tb-project-feature__link"
            href={project.website}
            target="_blank"
            rel="noreferrer"
          >
            Visit website <Arrow diagonal />
          </a>
        </div>
        <div
          className="tb-project-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${project.name} project information`}
        >
          <div
            className="tb-project-slide"
            id={slideId}
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeSlide + 1} of ${project.slides.length}`}
            aria-live="polite"
          >
            <figure className={`tb-project-slide__image ${slide.imageTone ? `tb-project-slide__image--${slide.imageTone}` : ''}`}>
              {slide.image ? (
                <img src={slide.image} alt={slide.alt} loading="eager" decoding="async" />
              ) : (
                <div className="tb-project-slide__visual">
                  <span>{slide.visual.eyebrow}</span>
                  <strong>{slide.title}</strong>
                  <ul>
                    {slide.visual.items.map((item, itemIndex) => (
                      <li key={item}>
                        <span>{String(itemIndex + 1).padStart(2, '0')}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </figure>
            <div className="tb-project-slide__content">
              <p className="tb-project-feature__eyebrow">{slide.label}</p>
              <h4>{slide.title}</h4>
              <p>{slide.description}</p>
            </div>
          </div>
          <div className="tb-project-carousel__controls">
            <span className="tb-project-carousel__count">
              {String(activeSlide + 1).padStart(2, '0')}
              <span> / {String(project.slides.length).padStart(2, '0')}</span>
            </span>
            <div className="tb-project-carousel__arrows">
              <button
                type="button"
                onClick={() => changeSlide(-1)}
                aria-label={`Previous ${project.name} information`}
                aria-controls={slideId}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => changeSlide(1)}
                aria-label={`Next ${project.name} information`}
                aria-controls={slideId}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const sectionByPath = {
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

  const changeProject = (direction) => {
    setActiveProject((current) => (
      (current + direction + projects.length) % projects.length
    ));
  };

  return (
    <div className="tb-site">
      <header className="tb-header">
        <a className="tb-wordmark" href="#home" aria-label="Taimoor Abbasi, home">
          <span className="tb-wordmark__mark">TA</span>
          <span>TAIMOOR ABBASI</span>
        </a>
        <nav className="tb-nav" aria-label="Main navigation">
          <a href="#work">Work <span>05</span></a>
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
                I’m Taimoor Abbasi, a full-stack developer with 2+ years of
                freelance experience building fast, scalable, security-first web and mobile applications.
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
              <span>WEB · iOS · ANDROID</span>
            </div>
            <span className="tb-profile-card__scribble" aria-hidden="true">↗</span>
          </aside>
        </section>

        <section className="tb-work" id="work">
          <div
            className="tb-projects-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected projects"
          >
            <div
              id="selected-project-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeProject + 1} of ${projects.length}`}
              aria-labelledby={`project-heading-${projects[activeProject].id}`}
              aria-live="polite"
            >
              <ProjectShowcase
                key={projects[activeProject].id}
                project={projects[activeProject]}
                index={activeProject}
              />
            </div>
            <div className="tb-project-carousel__controls tb-projects-carousel__controls">
              <span className="tb-project-carousel__count">
                {String(activeProject + 1).padStart(2, '0')}
                <span> / {String(projects.length).padStart(2, '0')}</span>
              </span>
              <div className="tb-project-carousel__arrows">
                <button
                  type="button"
                  onClick={() => changeProject(-1)}
                  aria-label="Previous project"
                  aria-controls="selected-project-slide"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  onClick={() => changeProject(1)}
                  aria-label="Next project"
                  aria-controls="selected-project-slide"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="tb-about" id="about">
          <div className="tb-about__label">
            <p className="tb-eyebrow">A LITTLE ABOUT ME</p>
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
            <div className="tb-about__actions">
              <a
                className="tb-button"
                href="/assets/taimoor-abbasi-resume.pdf"
                download
              >
                Download resume <span aria-hidden="true">↓</span>
              </a>
            </div>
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
                  <span>APR 2025 — PRESENT</span>
                  <span>INDEPENDENT</span>
                </div>
                <h4>Freelance Full-Stack Developer</h4>
                <ul>
                  <li>Lead client projects from requirements and MVP planning through implementation, release, and ongoing support.</li>
                  <li>Build responsive web and mobile applications, SaaS features, and real-time dashboards with React and Next.js.</li>
                  <li>Design database schemas and develop REST and GraphQL APIs for application workflows and multi-tenant products.</li>
                  <li>Implement role-based access, OAuth 2.0, JWT, and secure session flows.</li>
                  <li>Integrate payment gateways, third-party APIs, and webhooks, and support secure cloud deployments.</li>
                  <li>Troubleshoot and optimize application performance, strengthen authentication, and refine features based on client feedback.</li>
                </ul>
              </article>
              <article className="tb-resume-entry">
                <div className="tb-resume-entry__meta">
                  <span>SEP 2024 — MAR 2025</span>
                  <span>OAKVILLE, ONTARIO · CANADA</span>
                </div>
                <h4>Data Product Owner</h4>
                <p className="tb-resume-entry__organization">FirstService Residential · Contract</p>
                <ul>
                  <li>Managed master-data product backlogs through profiling, quality remediation, source-to-target mapping, and ERP readiness.</li>
                  <li>Translated business needs into user stories and acceptance criteria with subject matter experts and technical teams.</li>
                  <li>Tracked data-domain readiness, dependencies, and quality risks across migration waves.</li>
                </ul>
              </article>
              <article className="tb-resume-entry">
                <div className="tb-resume-entry__meta">
                  <span>MAR 2024 — AUG 2024</span>
                  <span>SILARIS SOLUTIONS</span>
                </div>
                <h4>Front-End Developer (Angular)</h4>
                <ul>
                  <li>Built responsive web interfaces using Angular, HTML, CSS, and JavaScript.</li>
                  <li>Implemented interactive front-end features with JavaScript and jQuery.</li>
                  <li>Contributed to enterprise web development through Agile delivery cycles.</li>
                </ul>
              </article>
              <article className="tb-resume-entry">
                <div className="tb-resume-entry__meta">
                  <span>FEB 2020 — NOV 2021</span>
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
