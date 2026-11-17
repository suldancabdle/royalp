import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const TITLE_WORDS = ['ROYAL', 'ELEVATOR', '&', 'ESCALATOR', 'LTD'];

export default function Hero({ ready }) {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const playedRef = useRef(false);

  useEffect(() => {
    if (!ready || playedRef.current) return;
    playedRef.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-kicker', { y: 22, opacity: 0, duration: 0.8 })
        .from(
          '.hero-word',
          { yPercent: 120, opacity: 0, duration: 1.05, stagger: 0.08, ease: 'power4.out' },
          '-=0.45'
        )
        .from('.hero-tagline', { y: 24, opacity: 0, duration: 0.8 }, '-=0.6')
        .from('.hero-sub', { y: 18, opacity: 0, duration: 0.7 }, '-=0.55')
        .from('.hero-actions .btn', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.45')
        .from('.hero-emblem', { x: 40, opacity: 0, duration: 1.1 }, '-=0.9')
        .from('.hero-stat', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.5')
        .from('.hero-scroll', { opacity: 0, duration: 0.6 }, '-=0.2');

      gsap.to('.hero-logo-card', {
        y: -14,
        duration: 3.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });

      gsap.to('.hero-bg img', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true">
        <img
          src="/assets/img/hero-optimized.jpg"
          alt=""
          width="1600"
          height="1066"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay" />
        <div className="hero-glow" />
      </div>

      <div className="hero-inner container">
        <div className="hero-copy">
          <p className="kicker kicker-light hero-kicker">{t('hero.kicker')}</p>
          <h1 className="hero-title">
            {TITLE_WORDS.map((word) => (
              <span className="hero-word-wrap" key={word}>
                <span className="hero-word">{word}</span>
              </span>
            ))}
          </h1>
          <p className="hero-tagline">{t('hero.tagline')}</p>
          <p className="hero-sub">{t('hero.sub')}</p>
          <div className="hero-actions">
            <a href="#services" className="btn btn-gold btn-lg">
              {t('hero.cta1')}
            </a>
            <a href="#contact" className="btn btn-outline btn-lg">
              {t('hero.cta2')}
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-value">100%</span>
              <span className="stat-label">{t('hero.stat1')}</span>
            </div>
            <div className="hero-stat">
              <span className="stat-value">Somalia</span>
              <span className="stat-label">{t('hero.stat2')}</span>
            </div>
            <div className="hero-stat">
              <span className="stat-value">24/7</span>
              <span className="stat-label">{t('hero.stat3')}</span>
            </div>
          </div>
        </div>

        <div className="hero-emblem">
          <div className="hero-logo-card">
            <span className="logo-card-ring" aria-hidden="true" />
            <img
              src="/assets/img/logo.png"
              alt="Royal Elevator & Escalator Ltd logo"
              width="433"
              height="577"
            />
          </div>
          <span className="hero-emblem-line" aria-hidden="true" />
          <span className="hero-emblem-note">{t('hero.note')}</span>
        </div>
      </div>

      <a href="#about" className="hero-scroll" aria-label={t('hero.scroll')}>
        <span className="hero-scroll-text">{t('hero.scroll')}</span>
        <span className="hero-scroll-line" />
      </a>
    </section>
  );
}
