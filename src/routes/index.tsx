import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  Cloud,
  Code2,
  Github,
  Linkedin,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deepika M — IT Student & Aspiring Developer" },
      {
        name: "description",
        content:
          "Meet Deepika M, an Information Technology undergraduate exploring full-stack development, cloud computing, and cybersecurity.",
      },
      { property: "og:title", content: "Deepika M — IT Student & Aspiring Developer" },
      {
        property: "og:description",
        content:
          "An Information Technology undergraduate curious about full-stack development, cloud computing, and cybersecurity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="portfolio-page" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="site-header__inner">
          <a className="wordmark" href="#top" aria-label="Deepika M, back to top">
            <span>Deepika M</span><span className="wordmark__dot" aria-hidden="true">.</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <a
            className="header-social"
            href="https://www.linkedin.com/in/deepika-m-579279381"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Deepika on LinkedIn (opens in a new tab)"
          >
            <Linkedin aria-hidden="true" size={17} />
            <span>Let’s connect</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__dot" /> Information Technology · Undergraduate</p>
            <h1 id="hero-title">Hello, I’m<span className="hero__name">Deepika M<span className="hero__period">.</span></span></h1>
            <p className="hero__intro">A curious student developer exploring how thoughtful technology can solve practical problems.</p>
            <div className="hero__interests" aria-label="Areas of interest">
              <span>Full-stack development</span><span>Cloud computing</span><span>Cybersecurity</span>
            </div>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">Explore my work <ArrowDownRight aria-hidden="true" size={17} /></a>
              <a className="button button--text" href="https://github.com/Deepika2559" target="_blank" rel="noreferrer">
                <Github aria-hidden="true" size={17} /> GitHub <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </div>
          </div>

          <aside className="snapshot-card" aria-label="Academic snapshot">
            <div className="snapshot-card__topline"><span className="snapshot-card__label">A little about my path</span><span className="snapshot-card__index">01 — 03</span></div>
            <div className="snapshot-card__score"><span className="snapshot-card__number">9.16</span><span className="snapshot-card__score-label">CGPA</span></div>
            <div className="snapshot-card__details">
              <div><span>Degree</span><strong>B.Tech · Information Technology</strong></div>
              <div><span>Batch</span><strong>2025 — 2029</strong></div>
              <div><span>Languages</span><strong>English · Tamil</strong></div>
            </div>
            <span className="snapshot-card__ornament" aria-hidden="true">D.</span>
          </aside>
          <div className="hero__footnote"><span>Based in curiosity</span><span>Scroll to explore <ArrowDownRight aria-hidden="true" size={14} /></span></div>
        </section>

        <section className="section-shell content-section" id="about" aria-labelledby="about-title">
          <SectionLabel number="01" title="A bit about me" />
          <div className="about-grid">
            <h2 className="section-title" id="about-title">Curiosity first.<br /><em>Progress every day.</em></h2>
            <div className="about-copy">
              <p>I’m an Information Technology undergraduate with a strong foundation in programming and a genuine interest in what technology can make possible.</p>
              <p>I enjoy learning by exploring ideas, collaborating with others, and working through practical challenges. Right now, I’m growing my understanding of full-stack development, cloud computing, and cybersecurity—one thoughtful step at a time.</p>
              <a className="inline-link" href="https://www.linkedin.com/in/deepika-m-579279381" target="_blank" rel="noreferrer">More about me on LinkedIn <ArrowUpRight aria-hidden="true" size={15} /></a>
            </div>
          </div>
        </section>

        <section className="section-shell content-section skills-section" aria-labelledby="skills-title">
          <SectionLabel number="02" title="What I’m learning" />
          <div className="section-heading-row">
            <h2 className="section-title" id="skills-title">Building a <em>strong foundation.</em></h2>
            <p className="section-aside">A growing toolkit, grounded in fundamentals and shaped by curiosity.</p>
          </div>
          <div className="skills-grid">
            <article className="skill-card">
              <div className="skill-card__icon"><Code2 aria-hidden="true" size={20} /></div>
              <p className="micro-label">Programming</p><h3>Languages I work with</h3>
              <div className="tag-list"><span>C</span><span>Python</span><span>Java</span></div>
            </article>
            <article className="skill-card skill-card--interest">
              <div className="skill-card__icon"><Cloud aria-hidden="true" size={20} /></div>
              <p className="micro-label">Curious about</p><h3>Where I want to explore</h3>
              <div className="tag-list"><span>Full-stack</span><span>Cloud</span><span>Cybersecurity</span></div>
            </article>
            <article className="skill-card skill-card--languages">
              <div className="skill-card__icon"><Braces aria-hidden="true" size={20} /></div>
              <p className="micro-label">Communication</p><h3>Languages</h3>
              <div className="tag-list"><span>English</span><span>Tamil</span></div>
            </article>
          </div>
        </section>

        <section className="projects-band" id="projects" aria-labelledby="projects-title">
          <div className="section-shell content-section">
            <SectionLabel number="03" title="Projects & hackathons" light />
            <div className="section-heading-row section-heading-row--projects">
              <h2 className="section-title" id="projects-title">Ideas shaped <em>together.</em></h2>
              <p className="section-aside">Concepts proposed during events—early explorations, not finished products.</p>
            </div>
            <div className="project-list">
              <article className="project-card">
                <div className="project-card__number">01</div>
                <div className="project-card__main">
                  <div className="project-card__meta"><span>Tech Kathon 2026</span><span>PSGCAS</span></div>
                  <h3>Convo2Action <span>— AI Meeting-to-Execution Engine</span></h3>
                  <p>A proposed AI-powered approach to turn meeting conversations into clear actions and decisions, helping teams stay aligned and accountable.</p>
                  <div className="project-card__focus"><span>Responsibilities & deadlines</span><span>Task execution tracking</span></div>
                </div>
                <span className="project-card__arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </article>
              <article className="project-card">
                <div className="project-card__number">02</div>
                <div className="project-card__main">
                  <div className="project-card__meta"><span>Ideafest</span><span>Ematix Private Limited</span></div>
                  <h3>Agri Trap <span>— Integrated AI Monitoring Concept</span></h3>
                  <p>A proposed integrated system exploring how AI could support farmers with crop and soil monitoring.</p>
                  <div className="project-card__focus"><span>Pest & disease detection</span><span>Weed identification</span><span>Soil monitoring</span></div>
                </div>
                <span className="project-card__arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </article>
            </div>
            <a className="projects-github" href="https://github.com/Deepika2559" target="_blank" rel="noreferrer"><Github aria-hidden="true" size={17} /> Find me on GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
          </div>
        </section>

        <section className="section-shell content-section" id="experience" aria-labelledby="experience-title">
          <SectionLabel number="04" title="Experience & leadership" />
          <div className="experience-grid">
            <div>
              <h2 className="section-title" id="experience-title">Learning by <em>doing.</em></h2>
              <p className="section-aside experience-intro">Early experiences that have helped me build confidence, teamwork, and a stronger foundation.</p>
            </div>
            <div className="experience-content">
              <article className="timeline-entry">
                <span className="timeline-entry__marker" aria-hidden="true" />
                <p className="micro-label">Four-week online internship</p>
                <h3>Full Stack Development Intern</h3><p className="timeline-entry__org">CodeAlpha</p>
                <p className="timeline-entry__copy">Gained exposure to full-stack development concepts and practical web-development activities, while strengthening programming and problem-solving fundamentals.</p>
              </article>
              <article className="leadership-entry">
                <div className="leadership-entry__heading"><Award aria-hidden="true" size={19} /><p className="micro-label">Leadership & community</p></div>
                <div className="leadership-item"><span>IEEE Executive Member</span><span>ITS</span></div>
                <div className="leadership-item"><span>2k26 Hackiton</span><span>Volunteer</span></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section-shell content-section certification-section" aria-labelledby="certifications-title">
          <SectionLabel number="05" title="Certifications" />
          <div className="section-heading-row">
            <h2 className="section-title" id="certifications-title">A little more <em>every day.</em></h2>
            <p className="section-aside">Learning across cloud, security, and the tools that help ideas take shape.</p>
          </div>
          <ul className="certification-list">
            <li><span className="certification-list__icon"><Cloud aria-hidden="true" size={17} /></span><span>AWS Cloud Practitioner Essentials</span><ArrowRight aria-hidden="true" size={15} /></li>
            <li><span className="certification-list__icon"><ShieldCheck aria-hidden="true" size={17} /></span><span>Cyber Security and Cloud Fundamentals 1.0</span><ArrowRight aria-hidden="true" size={15} /></li>
            <li><span className="certification-list__icon"><ShieldCheck aria-hidden="true" size={17} /></span><span>Introduction to Next Generation Firewall 1.0</span><ArrowRight aria-hidden="true" size={15} /></li>
            <li><span className="certification-list__icon"><Award aria-hidden="true" size={17} /></span><span>Statistics Onramp</span><ArrowRight aria-hidden="true" size={15} /></li>
            <li><span className="certification-list__icon"><Braces aria-hidden="true" size={17} /></span><span>Getting Started with Cisco Packet Tracer</span><ArrowRight aria-hidden="true" size={15} /></li>
          </ul>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-shell contact-section__inner">
            <div><p className="micro-label">06 / Say hello</p><h2 id="contact-title">Good things start<br /><em>with a conversation.</em></h2></div>
            <div className="contact-section__aside">
              <p>I’m always glad to connect with people who enjoy learning, building, and sharing ideas.</p>
              <div className="contact-links">
                <a href="https://www.linkedin.com/in/deepika-m-579279381" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" size={18} /> LinkedIn <ArrowUpRight aria-hidden="true" size={15} /></a>
                <a href="https://github.com/Deepika2559" target="_blank" rel="noreferrer"><Github aria-hidden="true" size={18} /> GitHub <ArrowUpRight aria-hidden="true" size={15} /></a>
              </div>
            </div>
            <div className="contact-section__footer"><span>Deepika M · Student Developer</span><a href="#top">Back to top ↑</a><span>Made with curiosity.</span></div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionLabel({ number, title, light = false }: { number: string; title: string; light?: boolean }) {
  return (
    <div className={`section-label${light ? " section-label--light" : ""}`}>
      <span>{number}</span><span className="section-label__line" aria-hidden="true" /><span>{title}</span>
    </div>
  );
}
