import { useState, useEffect } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #FDFAF5;
    --dark: #1A1A2E;
    --accent: #E84545;
    --soft: #F5F0E8;
    --text: #2C2C3E;
    --muted: #7A7A8C;
    --border: #E8E0D0;
    --card: #FFFFFF;
    --tag-bg: #FFF0F0;
    --tag-color: #C03030;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--text);
    line-height: 1.6;
  }

  .portfolio {
    max-width: 900px;
    margin: 0 auto;
  
  }
  .body-section{
  padding: 0 2rem 4rem;
  }

  /* NAV */
  nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 2rem  1rem 1rem 1rem;
    border-bottom: 1px solid var(--border);
    margin-bottom: 3rem;
    position: sticky;
    top: 0;
    background: var(--cream);
    z-index: 100;
  }

  .nav-logo {
    font-family: 'DM Serif Display', serif;
    font-size: 1.3rem;
    color: var(--dark);
  }

  .nav-links {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .nav-links a {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--muted);
    text-decoration: none;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.2s;
    background: none;
    border: none;
  }

  .nav-links a:hover { color: var(--accent); }

  /* HERO */
  .hero {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 3rem;
    align-items: center;
    padding: 3rem 0 4rem;
    border-bottom: 1px solid var(--border);
  }

  .hero-tag {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .hero-tag::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    display: inline-block;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  .hero h1 {
    font-family: 'DM Serif Display', serif;
    font-size: 3.5rem;
    line-height: 1.1;
    color: var(--dark);
    margin-bottom: 1.5rem;
  }

  .hero h1 em {
    font-style: italic;
    color: var(--accent);
  }

  .hero-desc {
    font-size: 1rem;
    color: var(--muted);
    max-width: 420px;
    line-height: 1.8;
    margin-bottom: 2rem;
  }

  .hero-btns {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .btn-primary {
    background: var(--dark);
    color: #fff;
    padding: 0.75rem 1.75rem;
    border-radius: 50px;
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: background 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .btn-primary:hover { background: var(--accent); }

  .btn-outline {
    background: transparent;
    color: var(--dark);
    padding: 0.75rem 1.75rem;
    border-radius: 50px;
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    border: 1.5px solid var(--border);
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .btn-outline:hover { border-color: var(--dark); }

  .hero-avatar {
    width: 160px;
    height: 160px;
    border-radius: 50%;
    background: linear-gradient(135deg, #E84545, #1A1A2E);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Serif Display', serif;
    font-size: 3.5rem;
    color: #fff;
    flex-shrink: 0;
  }

  .hero-stats {
    display: flex;
    gap: 2.5rem;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border);
  }

  .stat-num {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    color: var(--dark);
  }

  .stat-label {
    font-size: 0.75rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  /* SECTIONS */
  section {
    padding: 3.5rem 0;
    border-bottom: 1px solid var(--border);
  }

  .section-label {
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 0.5rem;
  }

  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    color: var(--dark);
    margin-bottom: 2.5rem;
  }

  /* SKILLS */
  .skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .skill-tag {
    background: var(--soft);
    color: var(--text);
    padding: 0.5rem 1.25rem;
    border-radius: 50px;
    font-size: 0.875rem;
    font-weight: 400;
    border: 1px solid var(--border);
    transition: all 0.2s;
  }

  .skill-tag:hover {
    background: var(--dark);
    color: #fff;
    border-color: var(--dark);
  }

  .skill-tag.highlight {
    background: var(--dark);
    color: #fff;
    border-color: var(--dark);
  }

  /* PROJECTS */
  .projects-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .project-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 1.75rem;
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
    cursor: default;
  }

  .project-card:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
    box-shadow: 0 12px 40px rgba(232,69,69,0.08);
  }

  .project-num {
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 0.5rem;
  }

  .project-name {
    font-family: 'DM Serif Display', serif;
    font-size: 1.4rem;
    color: var(--dark);
    margin-bottom: 0.75rem;
  }

  .project-desc {
    font-size: 0.875rem;
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 1.25rem;
  }

  .project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.25rem;
  }

  .project-tag {
    background: var(--tag-bg);
    color: var(--tag-color);
    padding: 0.3rem 0.875rem;
    border-radius: 50px;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .project-links {
    display: flex;
    gap: 0.75rem;
  }

  .project-link {
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--dark);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    transition: color 0.2s;
  }

  .project-link:hover { color: var(--accent); }

  /* EXPERIENCE */
  .exp-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 2rem;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1rem;
    align-items: start;
  }

  .exp-company {
    font-family: 'DM Serif Display', serif;
    font-size: 1.5rem;
    color: var(--dark);
    margin-bottom: 0.25rem;
  }

  .exp-role {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--accent);
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .exp-points {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .exp-points li {
    font-size: 0.875rem;
    color: var(--muted);
    padding-left: 1.25rem;
    position: relative;
    line-height: 1.6;
  }

  .exp-points li::before {
    content: '—';
    position: absolute;
    left: 0;
    color: var(--accent);
  }

  .exp-duration {
    font-size: 0.8rem;
    color: var(--muted);
    background: var(--soft);
    padding: 0.4rem 0.875rem;
    border-radius: 50px;
    white-space: nowrap;
    border: 1px solid var(--border);
    height: fit-content;
  }

  /* CONTACT */
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .contact-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: border-color 0.2s;
  }

  .contact-card:hover { border-color: var(--accent); }

  .contact-icon {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--soft);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    flex-shrink: 0;
    border: 1px solid var(--border);
  }

  .contact-label {
    font-size: 0.75rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 0.25rem;
  }

  .contact-value {
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--dark);
    word-break: break-all;
  }

  .contact-value a {
    color: var(--dark);
    text-decoration: none;
  }

  .contact-value a:hover { color: var(--accent); }

  /* FOOTER */
  footer {
    padding-top: 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer-name {
    font-family: 'DM Serif Display', serif;
    font-size: 1rem;
    color: var(--dark);
  }

  .footer-note {
    font-size: 0.8rem;
    color: var(--muted);
  }

  /* RESPONSIVE */
  @media (max-width: 640px) {
    .hero { grid-template-columns: 1fr; }
    .hero-avatar { display: none; }
    .hero h1 { font-size: 2.5rem; }
    .projects-grid { grid-template-columns: 1fr; }
    .contact-grid { grid-template-columns: 1fr; }
    .exp-card { grid-template-columns: 1fr; }
    .hero-stats { gap: 1.5rem; }
    footer { flex-direction: column; gap: 0.5rem; text-align: center; }
  }
`;

const projects = [
  {
    num: "01",
    name: "Fawda",
    desc: "Agricultural platform bridging the gap between farmers and laborers — solving rural hiring challenges through a web & app-based solution.",
    tags: ["HTML", "CSS", "Bootstrap"],
    github: "https://github.com/deepikaSingh-dev/fawda-project",
    live: "#",
  },
  {
    num: "02",
    name: "Moonhop",
    desc: "Multi-role job platform connecting students, applicants, and employers with dynamic role-specific UI and seamless interactivity.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    github: "#",
    live: "#",
  },
  {
    num: "03",
    name: "Sova",
    desc: "Integrated security management dashboard — asset tracking, guard scheduling, incident reporting, and person-of-interest monitoring.",
    tags: ["React", "Material UI", "Formik", "Axios"],
    github: "#",
    live: "#",
  },
  {
    num: "04",
    name: "ISI — Data Visualization",
    desc: "Web-based analytics platform generating dynamic visual survey reports with custom formula logic and PDF export functionality.",
    tags: ["React", "Bootstrap", "Charts", "CSS"],
    github: "#",
    live: "#",
  },
];

const skills = [
  { label: "React.js", highlight: true },
  { label: "Tailwind CSS", highlight: true },
  { label: "Material UI", highlight: true },
  { label: "JavaScript", highlight: false },
  { label: "HTML & CSS", highlight: false },
  { label: "Bootstrap", highlight: false },
  { label: "jQuery", highlight: false },
  { label: "WordPress", highlight: false },
  { label: "Responsive Design", highlight: false },
  { label: "Formik", highlight: false },
  { label: "Axios", highlight: false },
  { label: "REST APIs", highlight: false },
  { label: "Git & GitHub", highlight: false },
  { label: "Figma", highlight: false },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{styles}</style>
      <div className="portfolio">

        {/* NAV */}
        <nav style={{ boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.06)" : "none" }}>
          <div className="nav-logo">DS</div>
        <div className="nav-links">
  <a href="#skills" onClick={() => scrollTo("skills")}>Skills</a>
  <a href="#projects" onClick={() => scrollTo("projects")}>Work</a>
  <a href="#experience" onClick={() => scrollTo("experience")}>Experience</a>
  <a href="#contact" onClick={() => scrollTo("contact")}>Contact</a>
</div>
        </nav>
        <div className="body-section">
          {/* HERO */}
          <div className="hero">
            <div>
              <div className="hero-tag">Available for opportunities</div>
              <h1>
                Deepika<br />
                <em>Singh</em>
              </h1>
              <p className="hero-desc">
                Front-end developer &amp; web designer with 2+ years building
                responsive web applications using React.js, Tailwind CSS, and
                Material UI — delivering real products across agriculture, security,
                and recruitment domains.
              </p>
              <div className="hero-btns">
                <button className="btn-primary" onClick={() => scrollTo("projects")}>
                  View my work
                </button>
                <a className="btn-outline" href="mailto:singhdeepika41815@gmail.com">
                  Get in touch
                </a>
              </div>
              <div className="hero-stats">
                <div>
                  <div className="stat-num">2+</div>
                  <div className="stat-label">Years exp</div>
                </div>
                <div>
                  <div className="stat-num">4</div>
                  <div className="stat-label">Projects</div>
                </div>
                <div>
                  <div className="stat-num">9+</div>
                  <div className="stat-label">Tech skills</div>
                </div>
              </div>
            </div>
            <div className="hero-avatar">DS</div>
          </div>

          {/* SKILLS */}
          <section id="skills">
            <div className="section-label">What I work with</div>
            <div className="section-title">Skills</div>
            <div className="skills-grid">
              {skills.map((s) => (
                <span
                  key={s.label}
                  className={`skill-tag${s.highlight ? " highlight" : ""}`}
                >
                  {s.label}
                </span>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects">
            <div className="section-label">Selected work</div>
            <div className="section-title">Projects</div>
            <div className="projects-grid">
              {projects.map((p) => (
                <div className="project-card" key={p.num}>
                  <div className="project-num">{p.num}</div>
                  <div className="project-name">{p.name}</div>
                  <div className="project-desc">{p.desc}</div>
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span className="project-tag" key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a className="project-link" href={p.github} target="_blank" rel="noreferrer">
                      ↗ GitHub
                    </a>
                    {/* <a className="project-link" href={p.live} target="_blank" rel="noreferrer">
                      ↗ Live Demo
                    </a> */}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EXPERIENCE */}
          <section id="experience">
            <div className="section-label">Where I've worked</div>
            <div className="section-title">Experience</div>
            <div className="exp-card">
              <div>
                <div className="exp-company">Webnyxa Technologies</div>
                <div className="exp-role">Web Designer</div>
                <ul className="exp-points">
                  <li>Built responsive websites using HTML, CSS, JavaScript, Bootstrap, Tailwind and React.js</li>
                  <li>Collaborated with clients to understand requirements and deliver tailored solutions</li>
                  <li>Conducted usability testing to enhance user experience and optimize functionality</li>
                  <li>Delivered 4 major projects across agri-tech, security, recruitment and data analytics domains</li>
                </ul>
              </div>
              <div className="exp-duration">Sep 2022 — Jan 2025</div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact">
            <div className="section-label">Let's connect</div>
            <div className="section-title">Contact</div>
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon">✉</div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">
                    <a href="mailto:singhdeepika41815@gmail.com">
                      singhdeepika41815@gmail.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon">📞</div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">+91 87508 90522</div>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon">in</div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">
                    {/* REPLACE with your actual LinkedIn URL */}
                    <a href="https://www.linkedin.com/in/deepika-singh-0a533a254?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                      linkedin.com/in/my-profile
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon">⌂</div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">Noida, Uttar Pradesh</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* FOOTER */}
        <footer>
          <div className="footer-name">Deepika Singh</div>
          <div className="footer-note">Built with React.js · Deployed on Vercel</div>
        </footer>

      </div>
      <SpeedInsights />
    </>
  );
}
