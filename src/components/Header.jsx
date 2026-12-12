import { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';

const NAV = [
  { href: '#home', key: 'nav.home' },
  { href: '#about', key: 'nav.about' },
  { href: '#services', key: 'nav.services' },
  { href: '#solutions', key: 'nav.solutions' },
  { href: '/profile.html', key: 'nav.profile', external: true },
  { href: '#why', key: 'nav.why' },
  { href: '#contact', key: 'nav.contact' }
];

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-46% 0px -50% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Royal Elevator & Escalator Ltd — home">
          <span className="brand-mark">
            <img src="/assets/img/logo.png" alt="" width="433" height="577" />
          </span>
          <span className="brand-text">
            <span className="brand-name">Royal Elevator</span>
            <span className="brand-sub">&amp; Escalator Ltd</span>
          </span>
        </a>

        <nav className="nav-links" aria-label={t('nav.aria')}>
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link${active === item.href ? ' is-active' : ''}`}
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label={t('nav.language')}>
            <button
              type="button"
              className={`lang-btn${lang === 'en' ? ' is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <span className="lang-divider" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className={`lang-btn${lang === 'so' ? ' is-active' : ''}`}
              aria-pressed={lang === 'so'}
              onClick={() => setLang('so')}
            >
              SO
            </button>
          </div>

          <a href="#contact" className="btn btn-gold btn-sm nav-cta">
            {t('nav.cta')}
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('nav.close') : t('nav.open')}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        id="mobile-menu"
        aria-label={t('nav.mobile')}
      >
        {NAV.map((item) => (
          <a key={item.href} href={item.href} className="nav-link" onClick={() => setMenuOpen(false)}>
            {t(item.key)}
          </a>
        ))}
        <a href="#social" className="nav-link" onClick={() => setMenuOpen(false)}>
          {t('nav.social')}
        </a>
        <a href="#contact" className="btn btn-gold" onClick={() => setMenuOpen(false)}>
          {t('nav.cta')}
        </a>
      </nav>
    </header>
  );
}
