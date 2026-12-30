import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Mail, MapPin, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { navLinks, profile } from '../data/content';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const restoreFocusRef = useRef(true);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;

      setScrolled(y > 24);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      const probe = y + window.innerHeight * 0.34;
      let current = '';
      let currentTop = -Infinity;

      // Pick the furthest section (in document order) whose top has passed the probe.
      // Document order is used instead of nav order because the "Skills" block sits
      // inside the About section, ahead of Experience.
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + y;
        if (top <= probe && top >= currentTop) {
          currentTop = top;
          current = link.id;
        }
      });

      if (y + window.innerHeight >= doc.scrollHeight - 4) {
        current = navLinks[navLinks.length - 1].id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(scrollTimerRef.current);
    },
    [],
  );

  // Drawer behaviour: scroll lock, background inert, focus management, Escape, focus trap.
  useEffect(() => {
    if (!open) return undefined;

    const drawer = drawerRef.current;
    const header = document.querySelector('header.site-header');
    const background = [header, document.getElementById('main'), document.querySelector('footer')].filter(Boolean);

    restoreFocusRef.current = true;

    const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    const previousOverflow = document.body.style.overflow;
    const previousBodyPadding = document.body.style.paddingRight;
    const previousHeaderPadding = header ? header.style.paddingRight : '';

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      if (header) header.style.paddingRight = `${scrollbarWidth}px`;
    }
    background.forEach((element) => {
      element.inert = true;
    });

    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !drawer) return;

      const focusables = Array.from(drawer.querySelectorAll('a[href], button:not([disabled])')).filter(
        (element) => element.getClientRects().length > 0,
      );

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      const focusIsInside = drawer.contains(current);

      if (event.shiftKey) {
        if (current === first || !focusIsInside) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !focusIsInside) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        restoreFocusRef.current = false;
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousBodyPadding;
      if (header) header.style.paddingRight = previousHeaderPadding;
      background.forEach((element) => {
        element.inert = false;
      });
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      if (restoreFocusRef.current) {
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleDrawerNav = (event, link) => {
    // Let modified clicks (new tab, copy link, etc.) behave like normal anchors.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    restoreFocusRef.current = false;
    setOpen(false);

    // Wait for the scroll lock to be released and the drawer to start sliding out.
    window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      const target = document.getElementById(link.id);
      if (!target) return;

      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', link.href);
    }, 90);
  };

  const solid = scrolled || open;

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]" aria-hidden="true">
        <div
          className="h-full origin-left rounded-r-full bg-gradient-to-r from-[#ea580c] to-[#f97316]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header
        className={`site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-10 ${solid ? 'is-scrolled' : ''}`}
      >
        <div className="neu-nav mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-3 px-3 sm:px-4">
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Khandoker Sakir Hussain — home"
            className="inline-flex flex-none items-baseline pl-1 font-display text-[1.4rem] font-extrabold leading-none tracking-[-0.055em] text-[var(--text)]"
          >
            KSH<span className="text-[var(--accent)]">.</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex xl:absolute xl:left-1/2 xl:top-1/2 xl:flex-none xl:-translate-x-1/2 xl:-translate-y-1/2 xl:gap-1.5"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link lg:gap-1 lg:px-2.5 xl:gap-[0.42rem] xl:px-3.5 ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'location' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-none items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={onToggleTheme}
              className="theme-toggle"
            >
              <span className="theme-toggle-knob" aria-hidden="true">
                <Sun
                  size={13}
                  strokeWidth={2.4}
                  className={theme === 'dark' ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}
                />
                <Moon
                  size={13}
                  strokeWidth={2.4}
                  className={theme === 'light' ? '-rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}
                />
              </span>
            </button>

            <a
              href={profile.cvUrl}
              download={profile.cvFileName}
              className="btn btn-primary btn-sm"
              aria-label="Download Khandoker Sakir Hussain's CV as a PDF"
            >
              <Download size={15} strokeWidth={2.4} aria-hidden="true" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="icon-btn menu-toggle"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={18} strokeWidth={2.2} /> : <Menu size={18} strokeWidth={2.2} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={drawerRef}
        className={`mobile-drawer lg:hidden ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-drawer-backdrop" onClick={closeMenu} aria-hidden="true" />

        <div
          className="mobile-drawer-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
        >
          <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-5">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-ink)]">Menu</p>
              <h2
                id="mobile-drawer-title"
                className="mt-1.5 font-display text-lg font-extrabold leading-none tracking-[-0.04em] text-[var(--text)]"
              >
                Navigate
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              className="icon-btn"
              aria-label="Close navigation menu"
            >
              <X size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-2">
            <nav aria-label="Mobile">
              <ul className="space-y-2.5">
                {navLinks.map((link, index) => {
                  const isActive = active === link.id;

                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={(event) => handleDrawerNav(event, link)}
                        className={`drawer-link ${isActive ? 'is-active' : ''}`}
                        aria-current={isActive ? 'location' : undefined}
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span
                            className={`font-display text-[11px] font-bold tracking-[0.16em] ${
                              isActive ? 'text-[var(--accent-ink)]' : 'text-[var(--muted)]'
                            }`}
                          >
                            0{index + 1}
                          </span>
                          <span
                            className={`font-display text-[1.08rem] font-bold tracking-[-0.025em] ${
                              isActive ? 'text-[var(--accent-ink)]' : 'text-[var(--text)]'
                            }`}
                          >
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={2}
                          className={`flex-none ${isActive ? 'text-[var(--accent-ink)]' : 'text-[var(--muted)]'}`}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6">
              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                onClick={closeMenu}
                className="btn btn-primary w-full"
                aria-label="Download Khandoker Sakir Hussain's CV as a PDF"
              >
                <Download size={16} strokeWidth={2.4} aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-4 grid gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                onClick={closeMenu}
                className="neu-pressed-sm flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-soft)] transition-colors duration-300 hover:text-[var(--text)]"
              >
                <Mail size={15} strokeWidth={2.1} className="flex-none text-[var(--accent-ink)]" aria-hidden="true" />
                <span className="min-w-0 truncate">{profile.email}</span>
              </a>
              <a
                href={profile.phoneHref}
                onClick={closeMenu}
                className="neu-pressed-sm flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-soft)] transition-colors duration-300 hover:text-[var(--text)]"
              >
                <Phone size={15} strokeWidth={2.1} className="flex-none text-[var(--accent-ink)]" aria-hidden="true" />
                <span className="min-w-0 truncate">{profile.phone}</span>
              </a>
            </div>

            <div className="neu-groove mt-6" aria-hidden="true" />

            <div className="mt-5 space-y-2.5 text-xs leading-relaxed text-[var(--muted)]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  size={14}
                  strokeWidth={2.1}
                  className="mt-[0.12rem] flex-none text-[var(--accent-ink)]"
                  aria-hidden="true"
                />
                <span>{profile.location}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <span className="relative mt-[0.3rem] flex h-2 w-2 flex-none" aria-hidden="true">
                  <span className="status-ping status-dot absolute inline-flex h-full w-full rounded-full" />
                  <span className="status-dot relative inline-flex h-2 w-2 rounded-full" />
                </span>
                <span>{profile.availability}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
