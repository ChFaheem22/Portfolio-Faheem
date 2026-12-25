'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Mark } from './icons';
import Pill from './pill';

const ContactContext = createContext(() => {});

export function useContactModal() {
  return useContext(ContactContext);
}

const paths = [
  { href: '/#home', id: 'home', label: 'Home' },
  { href: '/#about', id: 'about', label: 'About' },
  { href: '/#works', id: 'works', label: 'Work' },
  { href: '/#services', id: 'services', label: 'Services' },
  { href: '/#experience', id: 'experience', label: 'Experience' },
  { href: '/#education', id: 'education', label: 'Education' },
  { href: '/#contact', id: 'contact', label: 'Contact' }
];

const social = [
  ['GitHub', 'https://github.com/ChFaheem22'],
  ['LinkedIn', 'https://linkedin.com/in/faheemch22'],
  ['Instagram', 'https://www.instagram.com/___faheem._'],
  ['Email', 'mailto:faheemchh779@gmail.com']
];

function Clock() {
  const [stamp, setStamp] = useState(null);

  useEffect(() => {
    const update = () => {
      const d = new Date();

      setStamp({
        time: new Intl.DateTimeFormat('en-PK', {
          timeZone: 'Asia/Karachi',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(d),

        date: new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Karachi',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }).format(d)
      });
    };

    update();
    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock">
      <span className="lbl">PKT</span>
      <span className="tm">{stamp?.time || '—'}</span>
      <span className="sep">/</span>
      <span className="dt">{stamp?.date || 'Lahore, Pakistan'}</span>
    </div>
  );
}

function Loading({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (
      sessionStorage.getItem('portfolio-loaded') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onDone();
      return;
    }

    let id, timeout;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1050);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));

      if (t < 1) {
        id = requestAnimationFrame(tick);
      } else {
        setOut(true);
        sessionStorage.setItem('portfolio-loaded', '1');
        timeout = setTimeout(onDone, 700);
      }
    };

    id = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(id);
      clearTimeout(timeout);
    };
  }, [onDone]);

  return (
    <div
      className={`loader ${out ? 'out' : ''}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="loader-c">
        <div className="loader-b">
          <Mark />
          Faheem
        </div>

        <p className="loader-t">
          Built with purpose, shipped with precision.
        </p>
      </div>

      <div className="loader-p loader-c">
        <div className="track">
          <div
            className="fill"
            style={{ width: progress + '%' }}
          />
        </div>

        <div className="loader-r">
          <span>Loading</span>
          <span>{String(progress).padStart(3, '0')}</span>
        </div>
      </div>
    </div>
  );
}

function Footer({ openContact }) {
  return (
    <footer>
      <div className="shell fin">
        <div className="fcta">
          <h2>
            Have a project in mind?
            <br />
            Let&apos;s get to work.
          </h2>

          <Pill variant="light" onClick={openContact} up>
            Start a project
          </Pill>
        </div>

        <div className="fcols">
          <div className="fbrand">
            <Link href="/" className="brand">
              <Mark />
              Faheem
            </Link>

            <p>
              Software engineering student and frontend developer,
              building purposeful web and mobile applications in Lahore.
            </p>
          </div>

          <div className="fcol">
            <h4>Portfolio</h4>

            <ul>
              {[
                ['About', '/#about'],
                ['Experience', '/#experience'],
                ['Education', '/#education'],
                ['Projects', '/#works'],
                ['Contact', '/#contact']
              ].map(([label, href]) => (
                <li key={href}>
                  <Link className="lift" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="fcol">
            <h4>Expertise</h4>

            <ul>
              {[
                'Frontend Development',
                'Mobile Apps',
                'Full-Stack Development',
                'UI Implementation'
              ].map(label => (
                <li key={label}>
                  <Link className="lift" href="/#services">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="fcol">
            <h4>Social</h4>

            <ul>
              {social.map(([label, href]) => (
                <li key={href}>
                  <a
                    className="lift"
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="legal">
          <span>
            © {new Date().getFullYear()} Faheem. All rights reserved.
          </span>

          <div className="lk">
            <a
              className="lift"
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume (PDF)
            </a>

            <Link className="lift" href="/#contact">
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      <div className="fwm" aria-hidden="true">
        FAHEEM
      </div>
    </footer>
  );
}

function ContactModal({ onClose, dialogRef }) {
  return (
    <div
      className="modal open"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="mp"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
        tabIndex={-1}
      >
        <button
          className="mclose"
          onClick={onClose}
          aria-label="Close contact form"
        >
          ✕
        </button>

        <div className="mh">
          <span className="mk">Start a project</span>

          <h2 id="modal-heading">
            Tell me what you&apos;re building.
          </h2>
        </div>

        <form
          className="form"
          action="https://formsubmit.co/faheemchh779@gmail.com"
          method="POST"
        >
          <input
            type="hidden"
            name="_subject"
            value="New project request from your portfolio"
          />

          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="true" />

          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              required
              placeholder="Your name"
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
            />
          </label>

          <label>
            Project
            <textarea
              name="message"
              rows={4}
              required
              placeholder="A few words about your project, timeline, and budget."
            />
          </label>

          <div className="frow">
            <span className="fnote">
              Your request is sent through FormSubmit.
            </span>

            <Pill type="submit" up>
              Send request
            </Pill>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const home = pathname === '/';

  const [menu, setMenu] = useState(false);
  const [contact, setContact] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const dialogRef = useRef(null);
  const previousFocus = useRef(null);

  const done = useRef(() => {
    setLoading(false);
    document.dispatchEvent(new Event('portfolio:intro-ready'));
  }).current;

  useEffect(() => {
    const deepLink =
      window.location.hash && window.location.hash !== '#home';

    if (deepLink) {
      sessionStorage.setItem('portfolio-loaded', '1');
      document.dispatchEvent(new Event('portfolio:intro-ready'));
    } else if (
      !sessionStorage.getItem('portfolio-loaded') &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setLoading(true);
    }
  }, []);

  useEffect(() => {
    if (!home) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const y = window.scrollY;
      setScrolled(y > 72);

      const offset =
        (document.querySelector('.hdr')?.getBoundingClientRect().height || 76)
        + 56;

      let current = 'home';

      for (const path of paths) {
        const section = document.getElementById(path.id);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          current = path.id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, [home]);

  const navigateFromMenu = (event, href) => {
    setMenu(false);

    if (!home) return;

    event.preventDefault();

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const id = href.split('#')[1] || 'home';
        const target = document.getElementById(id);

        if (!target) return;

        if (window.location.hash !== `#${id}`) {
          window.history.pushState(null, '', href);
        }

        setActiveSection(id);

        const behavior = matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
          ? 'instant'
          : 'smooth';

        if (id === 'home') {
          window.scrollTo({ top: 0, behavior });
        } else {
          target.scrollIntoView({
            block: 'start',
            behavior
          });
        }
      })
    );
  };

  useEffect(() => {
    setMenu(false);
    setContact(false);
  }, [pathname]);

  const openMenu = () => {
    previousFocus.current = document.activeElement;
    setMenu(true);
  };

  const openContact = () => {
    if (!menu) {
      previousFocus.current = document.activeElement;
    }

    setMenu(false);
    setContact(true);
  };

  const close = () => {
    setMenu(false);
    setContact(false);

    requestAnimationFrame(() => previousFocus.current?.focus());
  };

  useEffect(() => {
    if (!menu && !contact && !loading) return;

    document.documentElement.classList.add('locked');

    return () =>
      document.documentElement.classList.remove('locked');
  }, [menu, contact, loading]);

  useEffect(() => {
    if (!menu && !contact) return;

    const dialog = dialogRef.current;
    dialog?.querySelector('button')?.focus();

    const handler = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }

      if (e.key === 'Tab' && dialog) {
        const nodes = [
          ...dialog.querySelectorAll(
            'a[href],button:not([disabled]),input:not([type=hidden]),textarea'
          )
        ];

        if (!nodes.length) return;

        const first = nodes[0];
        const last = nodes[nodes.length - 1];

        if (
          e.shiftKey &&
          (
            document.activeElement === first ||
            !dialog.contains(document.activeElement)
          )
        ) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          (
            document.activeElement === last ||
            !dialog.contains(document.activeElement)
          )
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handler);

    return () =>
      document.removeEventListener('keydown', handler);
  }, [menu, contact]);

  return (
    <ContactContext.Provider value={openContact}>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {loading && <Loading onDone={done} />}

      <div inert={menu || contact || undefined}>
        <header
          className={`hdr ${
            home ? (scrolled ? 'scrolled' : '') : 'inner'
          }`}
        >
          <div className="shell hdr-in">
            <a
              href={home ? '#home' : '/#home'}
              onClick={event => navigateFromMenu(event, '/#home')}
              className="brand"
            >
              <span className="hov">
                <Mark />
                Faheem
              </span>
            </a>

            <nav className="pnav" aria-label="Primary navigation">
              <ul>
                {paths.map(({ href, id, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={
                        id === 'home'
                          ? event => navigateFromMenu(event, href)
                          : undefined
                      }
                      className={activeSection === id ? 'cur' : ''}
                      aria-current={
                        activeSection === id ? 'location' : undefined
                      }
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hdr-r">
              <Clock />

              <button
                className="menu-btn"
                aria-label="Open menu"
                onClick={openMenu}
                aria-haspopup="dialog"
                aria-expanded={menu}
              >
                <span className="hov">
                  <svg
                    className="ic"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>

                  <span className="menu-label">Menu</span>
                </span>
              </button>
            </div>
          </div>
        </header>

        <main
          id="main"
          className={home ? 'home-content' : 'inner-content'}
        >
          {children}
        </main>

        <Footer openContact={openContact} />
      </div>

      {/* Minimal Full Screen Menu */}

      {menu && (
        <div
          className="nav open nav-minimal"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          ref={dialogRef}
        >
          <div className="nav-top">
            <button
              type="button"
              className="nclose"
              onClick={close}
            >
              ✕ Close
            </button>
          </div>

          <nav
            className="shell nav-m"
            aria-label="Menu navigation"
          >
            <ul>
              {paths.map(({ href, id, label }, i) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={event => navigateFromMenu(event, href)}
                    aria-current={
                      activeSection === id ? 'location' : undefined
                    }
                    style={{ '--i': i }}
                  >
                    <span className="n" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <span className="t">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      {contact && (
        <ContactModal
          onClose={close}
          dialogRef={dialogRef}
        />
      )}

      {/* Responsive Menu CSS */}

      <style jsx global>{`
        .nav.nav-minimal {
          height: 100dvh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .nav.nav-minimal .nav-top {
          flex: 0 0 auto;
          justify-content: flex-end;
          padding: clamp(12px, 2.5dvh, 24px)
                   clamp(20px, 3vw, 48px) 0;
        }

        .nav.nav-minimal .nav-m {
          flex: 1 1 0;
          min-height: 0;
          width: 100%;
          overflow-y: auto;
          overscroll-behavior: contain;
          justify-content: flex-start;
          padding: 12px clamp(20px, 3vw, 48px)
                   max(20px, env(safe-area-inset-bottom));
        }

        .nav.nav-minimal .nav-m ul {
          flex: none;
          margin-block: auto;
          gap: clamp(2px, 0.65dvh, 8px);
        }

        .nav.nav-minimal .nav-m a {
          align-items: baseline;
          gap: clamp(12px, 1.5vw, 24px);
          font-size: clamp(
            1.7rem,
            min(5.2vw, 7.65dvh),
            3.55rem
          );
          line-height: 1.05;
          padding-block: clamp(4px, 0.7dvh, 8px);
        }

        .nav.nav-minimal .nav-m .n {
          flex: 0 0 1.5rem;
          font-size: 0.9rem;
        }

        .nav.nav-minimal .nav-m .t {
          white-space: normal;
        }
      `}</style>
    </ContactContext.Provider>
  );
}