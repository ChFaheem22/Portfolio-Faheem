
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { Arrow, Globe, Mark, Dot } from './components/icons';
import Pill from './components/pill';
import LiquidHero from './components/liquid-hero';
import ProjectCard from './components/project-card';
import { useContactModal } from './components/site-shell';
import { projects } from './projects/data';
import AboutSection from './about/section';
import ExperienceSection from './experience/section';
import EducationSection from './education/section';
import ContactSection from './contact/section';
import CaseStudies from './components/case-studies';
import PortfolioEffects from './components/portfolio-effects';

const highlights = [
  { cap: 'Frontend engineering', ttl: 'Built to be used.' },
  { cap: 'Mobile development', ttl: 'Designed for real life.' },
  { cap: 'Full-stack apps', ttl: 'From idea to product.' }
];

const stack = [
  'React', 'Next.js', 'Node.js', 'MongoDB',
  'Flutter', 'Python', 'Firebase', 'Git'
];

const services = [
  ['Frontend Development', 'Responsive, accessible interfaces in React and Next.js.'],
  ['Mobile Apps', 'Cross-platform Flutter apps with Firebase sign-in and storage.'],
  ['Full-Stack (MERN)', 'MongoDB, Express, React and Node — auth, bookings and dashboards.'],
  ['UI Implementation', 'Reusable components built from Figma designs.'],
  ['Performance', 'Optimizing website load speed and user experience.'],
  ['Teamwork', 'Collaborating through Git branches, pull requests and code reviews.']
];

function Highlight() {
  const [idx, setIdx] = useState(0);

  const move = (d) =>
    setIdx(i => (i + d + highlights.length) % highlights.length);

  return (
    <div className="hc rv" style={{ '--d': '400ms' }}>
      <div className="card-in">
        <div className="tile">
          <Image
            src="/pic-2.jpeg"
            alt="Faheem"
            width={120}
            height={120}
          />
        </div>

        <div className="panel2">
          <div className="slot" aria-live="polite" key={idx}>
            <div className="cap">{highlights[idx].cap}</div>
            <div className="ttl">{highlights[idx].ttl}</div>
          </div>

          <div className="cr">
            <div className="dots" aria-hidden="true">
              {highlights.map((_, i) => (
                <i key={i} className={i === idx ? 'on' : ''} />
              ))}
            </div>

            <div className="nv">
              <button
                className="nb"
                onClick={() => move(-1)}
                aria-label="Previous highlight"
              >
                <Arrow className="back-arrow" />
              </button>

              <button
                className="nb"
                onClick={() => move(1)}
                aria-label="Next highlight"
              >
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Count({ value, suffix = '', label }) {
  const element = useRef(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    let raf = 0;

    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) return;

    const node = element.current;

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(i => i.isIntersecting)) return;

      observer.disconnect();

      const start = performance.now();

      setN(0);

      function tick(now) {
        const t = Math.min(1, (now - start) / 1050);

        setN(Math.round(value * (1 - (1 - t) ** 3)));

        if (t < 1) raf = requestAnimationFrame(tick);
      }

      raf = requestAnimationFrame(tick);

    }, { threshold: .35 });

    if (node) observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };

  }, [value]);

  return (
    <li ref={element} className="rv">
      <div className="sn">{n}{suffix}</div>
      <div className="sl">{label}</div>
    </li>
  );
}

function LineHeading({ children, className = '', id }) {
  return (
    <h2 className={`lr ${className}`} id={id}>
      <span className="ln">
        <span>{children}</span>
      </span>
    </h2>
  );
}

export default function Home() {

  const openContact = useContactModal();
  const root = useRef(null);

  useEffect(() => {
    const container = root.current;

    container.classList.add('reveal-ready');

    const nodes = [
      ...container.querySelectorAll('.rv,.lr,.wr,.gate-h')
    ];

    const heroNodes = nodes.filter(el => el.closest('.hero'));

    if (
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      nodes.forEach(el => el.classList.add('in'));
      return;
    }

    const showHero = () =>
      heroNodes.forEach(el => el.classList.add('in'));

    if (sessionStorage.getItem('portfolio-loaded')) {
      showHero();
    } else {
      document.addEventListener(
        'portfolio:intro-ready',
        showHero,
        { once: true }
      );
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -7% 0px'
    });

    nodes
      .filter(el => !heroNodes.includes(el))
      .forEach(el => io.observe(el));

    return () => {
      io.disconnect();
      document.removeEventListener(
        'portfolio:intro-ready',
        showHero
      );
    };

  }, []);

  return (
    <div ref={root}>

      {/* Global Portfolio Animation Effects */}
      <PortfolioEffects rootRef={root} />

      {/* HERO SECTION */}

      <section
        id="home"
        className="hero"
        aria-label="Introduction"
      >

        <LiquidHero />

        <div className="vignette" />

        <div className="wm gate-h" aria-hidden="true">
          FAHEEM
        </div>

        <div className="shell hero-g">

          <div className="hl">

            <div
              className="eyebrow rv"
              style={{ '--d': '200ms' }}
            >
              Frontend engineer · Lahore, Pakistan
            </div>

            <h1 className="h1 lr">

              <span className="ln">
                <span style={{ '--ld': '250ms' }}>
                  Building digital
                </span>
              </span>

              <span className="ln">
                <span style={{ '--ld': '370ms' }}>
                  experiences
                </span>
              </span>

              <span className="ln">
                <span style={{ '--ld': '490ms' }}>
                  with purpose.
                </span>
              </span>

            </h1>

            <div
              className="rating rv"
              style={{ '--d': '650ms' }}
            >
              <Mark className="hero-status-mark" />
              <p>Open to freelance and internship opportunities</p>
            </div>

            <div
              className="cta-row rv"
              style={{ '--d': '750ms' }}
            >
              <Pill onClick={openContact}>
                Let&apos;s Talk
              </Pill>

              <Pill
                href="#works"
                variant="outline"
                arrow={false}
              >
                View Work
              </Pill>
            </div>

            <div
              className="hero-social rv"
              style={{ '--d': '850ms' }}
            >

              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="lift"
              >
                Resume <Arrow up />
              </a>

              <a
                href="https://github.com/ChFaheem22"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/faheemch22"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>

          <div className="hr">

            <Highlight />

            <div
              className="partners rv"
              style={{ '--d': '550ms' }}
            >

              <p className="lbl">Core technologies</p>

              <div className="pgrid">
                {stack.map(tool => (
                  <span className="pitem" key={tool}>
                    <Dot />
                    {tool}
                  </span>
                ))}
              </div>

            </div>
          </div>

        </div>

        <div
          className="status rv"
          style={{ '--y': '0px', '--d': '900ms' }}
        >
          <div className="shell">

            <span>Building since 2023</span>

            <span className="mid">
              Lahore · Open to remote work
            </span>

            <a className="scroll-h" href="#about">
              Scroll to explore <span>↓</span>
            </a>

          </div>
        </div>

      </section>


      {/* ABOUT SECTION */}

      <section
        id="about"
        className="about"
        aria-labelledby="about-h"
      >
        <div className="shell">

          <div className="gl">

            <Globe className="globe-bg" />

            <span className="eyebrow rv">
              About me
            </span>

            <div
              className="gm rv"
              style={{ '--d': '150ms' }}
            >
              <Globe />

              <span>
                Based in Lahore, Pakistan.
                Building for the web and mobile.
              </span>

            </div>
          </div>

          <div className="statement">

            <h2 className="wr" id="about-h">

              {[
                'I’m Faheem, a software engineering student and frontend developer.',
                ' I build web and mobile apps with React, Next.js, Flutter and the MERN stack.'
              ].map((part, k) => (

                <span
                  className={k ? 'muted' : undefined}
                  key={k}
                >

                  {part.split(/(\s+)/).map((w, i) =>

                    w.trim() ? (

                      <span
                        key={i}
                        className="wd"
                        style={{
                          '--wd': `${(k * 12 + i / 2) * 35}ms`
                        }}
                      >
                        {w}
                      </span>

                    ) : w

                  )}

                </span>

              ))}

            </h2>

            <div
              className="about-row rv"
              style={{ '--d': '200ms' }}
            >

              <div>

                <p className="l">Find me online</p>

                <div className="socials">

                  <a
                    className="soc soc-x"
                    href="https://github.com/ChFaheem22"
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub />
                  </a>

                  <a
                    className="soc soc-o"
                    href="https://linkedin.com/in/faheemch22"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin />
                  </a>

                  <a
                    className="soc soc-o"
                    href="https://www.instagram.com/___faheem._"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaInstagram />
                  </a>

                </div>
              </div>

              <Pill href="#about-details" variant="outline">
                More About Me
              </Pill>

            </div>
          </div>
        </div>
      </section>


      {/* DETAILED ABOUT AND SKILLS */}

      <AboutSection />


      {/* FOUR ANIMATED BLOCKS */}

      <section className="band" aria-label="My approach">

        <ul className="shell">

          {[
            ['I', 'light'],
            ['Build', 'accent'],
            ['Digital', 'dark'],
            ['Solutions', 'ghost']
          ].map(([label, style], i) => (

            <li
              className="rv"
              key={style}
              style={{
                '--y': '28px',
                '--d': `${i * 120}ms`
              }}
            >

              <div className={`bt bt-${style}`}>
                {label}
              </div>

            </li>

          ))}

        </ul>
      </section>


      {/* PROJECTS SECTION */}

      <section
        id="works"
        className="works"
        aria-labelledby="works-h"
      >

        <div className="shell">

          <div className="centre">

            <span className="eyebrow rv">
              Portfolio
            </span>

            <LineHeading id="works-h">
              Selected Work
            </LineHeading>

          </div>

          <ul className="pgridc">

            {projects.map(project => (
              <ProjectCard
                key={project.slug}
                project={project}
              />
            ))}

          </ul>

          <CaseStudies />

        </div>

      </section>


      {/* SERVICES SECTION */}

      <section
        id="services"
        className="services"
        aria-labelledby="services-h"
      >

        <div className="shell">

          <span className="eyebrow rv">
            Expertise
          </span>

          <LineHeading id="services-h">
            What I do best
          </LineHeading>

          <ul>

            {services.map(([title, desc], i) => (

              <li
                className="srow rv"
                style={{
                  '--y': '24px',
                  '--d': `${i * 60}ms`
                }}
                key={title}
              >

                <Link href="#skills">

                  <span className="sidx">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <h3>{title}</h3>

                  <p className="sdesc">
                    {desc}
                  </p>

                  <span className="sarr">
                    <Arrow up />
                  </span>

                </Link>

              </li>

            ))}

          </ul>
        </div>
      </section>


      {/* EXPERIENCE SECTION */}

      <ExperienceSection />


      {/* EDUCATION SECTION */}

      <EducationSection />


      {/* STATISTICS SECTION */}

      <section
        className="stats"
        aria-label="Portfolio statistics"
      >

        <div className="shell">

          <div
            className="spanel rv"
            style={{ '--y': '40px' }}
          >

            <span className="eyebrow light">
              By the numbers
            </span>

            <LineHeading>
              Proof in the work, not the words.
            </LineHeading>

            <ul className="sgrid">

              <Count
                value={6}
                suffix="+"
                label="Projects shipped"
              />

              <Count
                value={15}
                suffix="+"
                label="Technologies"
              />

              <Count
                value={3}
                label="Internships"
              />

              <Count
                value={2}
                label="Live demos"
              />

            </ul>

          </div>
        </div>

      </section>


      {/* CONTACT SECTION */}

      <ContactSection />

    </div>
  );
}
